// The microphone for "Record my voice" (editor/recordings.js). A page can use the microphone by itself, but WebKit turned it off and on
// again, even seconds after it was ready, which spoiled takes. This uses the Mac's own recorder, which leaves it on.
import AVFoundation
import WebKit

final class Microphone: NSObject, WKScriptMessageHandlerWithReply, AVCaptureAudioDataOutputSampleBufferDelegate {
    typealias Reply = @MainActor (Any?, String?) -> Void
    let allowed: (WKScriptMessage) -> Bool
    let queue = DispatchQueue(label: "microphone") // everything below is used only here
    var session: AVCaptureSession?
    weak var page: WKWebView?
    var parts: [[Float]] = [] // a few milliseconds each, with the inputs side by side: 1, 2, 1, 2…
    var inputs = 1, rate = 48000.0, frames = 0
    var recording = false, cutOut = false
    var lastHeard = 0.0, steadySince = 0.0, shownAt = 0.0, loudest: Float = 0

    init(allowed: @escaping (WKScriptMessage) -> Bool) {
        self.allowed = allowed
        super.init()
        for name in [AVCaptureDevice.wasDisconnectedNotification, AVCaptureSession.runtimeErrorNotification] {
            NotificationCenter.default.addObserver(forName: name, object: nil, queue: nil) { [weak self] note in
                self?.queue.async { self?.lost(note.object) }
            }
        }
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage, replyHandler: @escaping Reply) {
        guard allowed(message), let ask = message.body as? [String: Any] else { return replyHandler(nil, "Not allowed") }
        let reply: (Any?, String?) -> Void = { value, problem in DispatchQueue.main.async { replyHandler(value, problem) } }
        page = message.webView
        switch ask["do"] as? String {
        case "open":
            AVCaptureDevice.requestAccess(for: .audio) { yes in
                self.queue.async { yes ? self.open(ask["id"] as? String, reply) : reply(nil, "NotAllowedError") }
            }
        case "start": queue.async { self.start(before: ask["before"] as? Double ?? 0); reply(true, nil) }
        case "stop": queue.async { reply(self.stop(), nil) }
        case "close": queue.async { self.close(); reply(true, nil) }
        default: reply(nil, "Not allowed")
        }
    }

    func microphones() -> [AVCaptureDevice] {
        var kinds: [AVCaptureDevice.DeviceType] = [.builtInMicrophone, .externalUnknown]
        if #available(macOS 14, *) { kinds = [.microphone, .external] }
        return AVCaptureDevice.DiscoverySession(deviceTypes: kinds, mediaType: .audio, position: .unspecified).devices
    }

    func open(_ id: String?, _ reply: @escaping (Any?, String?) -> Void) {
        close()
        let all = microphones()
        guard let device = all.first(where: { $0.uniqueID == id }) ?? AVCaptureDevice.default(for: .audio) ?? all.first else { return reply(nil, "NotFoundError") }
        let session = AVCaptureSession(), output = AVCaptureAudioDataOutput()
        output.audioSettings = [
            AVFormatIDKey: kAudioFormatLinearPCM, AVLinearPCMBitDepthKey: 32, AVLinearPCMIsFloatKey: true,
            AVLinearPCMIsNonInterleaved: false, AVLinearPCMIsBigEndianKey: false,
        ]
        output.setSampleBufferDelegate(self, queue: queue)
        guard let input = try? AVCaptureDeviceInput(device: device), session.canAddInput(input), session.canAddOutput(output) else {
            return reply(nil, "That microphone can't be used. Choose another.")
        }
        session.addInput(input)
        session.addOutput(output)
        self.session = session
        session.startRunning()
        ready(session, tries: 0) { problem in
            reply(problem == nil ? ["id": device.uniqueID, "all": all.map { ["id": $0.uniqueID, "name": $0.localizedName] }] : nil, problem)
        }
    }

    /// Once sound has been arriving without a break for a moment, so that any thump as it turns on is over.
    func ready(_ session: AVCaptureSession?, tries: Int, _ done: @escaping (String?) -> Void) {
        guard session === self.session else { return done("Closed") }
        let now = CACurrentMediaTime()
        if lastHeard > 0, now - lastHeard < 0.3, now - steadySince > 0.7 { return done(nil) }
        if tries > 100 { return done("The microphone isn't sending any sound. Check that it's plugged in, or choose another.") }
        queue.asyncAfter(deadline: .now() + 0.05) { self.ready(session, tries: tries + 1, done) }
    }

    func captureOutput(_ output: AVCaptureOutput, didOutput buffer: CMSampleBuffer, from connection: AVCaptureConnection) {
        guard output === session?.outputs.first,
            let format = CMSampleBufferGetFormatDescription(buffer).flatMap({ CMAudioFormatDescriptionGetStreamBasicDescription($0)?.pointee }),
            let block = CMSampleBufferGetDataBuffer(buffer)
        else { return }
        var samples = [Float](repeating: 0, count: CMBlockBufferGetDataLength(block) / 4)
        guard CMBlockBufferCopyDataBytes(block, atOffset: 0, dataLength: samples.count * 4, destination: &samples) == noErr else { return }
        heard(samples, inputs: Int(format.mChannelsPerFrame), rate: format.mSampleRate)
    }

    func heard(_ samples: [Float], inputs: Int, rate: Double) {
        guard !samples.isEmpty, inputs > 0 else { return }
        if inputs != self.inputs || rate != self.rate { (parts, frames, self.inputs, self.rate) = ([], 0, inputs, rate) }
        let now = CACurrentMediaTime()
        if now - lastHeard > 0.3 {
            steadySince = now
            if recording { cutOut = true }
        }
        lastHeard = now
        parts.append(samples)
        frames += samples.count / inputs
        if !recording { forget(allBut: 0.5) }
        loudest = samples.reduce(loudest) { max($0, abs($1)) }
        if now - shownAt > 0.06 {
            tell("micLevel", String(loudest))
            (loudest, shownAt) = (0, now)
        }
    }

    func forget(allBut seconds: Double) {
        while let first = parts.first, Double(frames - first.count / inputs) >= seconds * rate {
            frames -= first.count / inputs
            parts.removeFirst()
        }
    }

    func start(before: Double) {
        if before > 0 { forget(allBut: before) } else { (parts, frames) = ([], 0) }
        (recording, cutOut) = (true, false)
    }

    func stop() -> [String: Any] {
        recording = false
        let all = parts.flatMap { $0 }
        (parts, frames) = ([], 0)
        // A box with several inputs often has a microphone in only one, so use the loudest.
        var one: [Float] = [], most: Float = -1
        for i in 0..<inputs {
            let input: [Float] = stride(from: i, to: all.count, by: inputs).map { all[$0] }
            let power: Float = input.reduce(0) { $0 + $1 * $1 }
            if power > most { (one, most) = (input, power) }
        }
        let sound = one.withUnsafeBytes { Data($0).base64EncodedString() }
        return ["samples": sound, "rate": rate, "cutOut": cutOut, "works": session != nil && CACurrentMediaTime() - lastHeard < 1]
    }

    func close() {
        session?.stopRunning()
        session = nil
        (parts, frames, recording, lastHeard) = ([], 0, false, 0)
    }

    func lost(_ what: Any?) {
        guard let session else { return }
        let used = session.inputs.contains { ($0 as? AVCaptureDeviceInput)?.device === what as AnyObject? }
        if used || session === what as AnyObject? {
            session.stopRunning()
            self.session = nil // what was heard so far is kept
            tell("micLost", "")
        }
    }

    func tell(_ function: String, _ value: String) {
        DispatchQueue.main.async { self.page?.evaluateJavaScript("window.\(function)?.(\(value))") }
    }
}
