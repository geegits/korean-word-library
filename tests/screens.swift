// Opens the website at a device's size, in Safari's engine, and runs a test's script in it. Used by test_screens.py, which starts a few of
// these. They keep running and share the work, as starting one for every window kept the whole Mac busy.
// Arguments: a folder, clock.js, and the most windows to have open. Each job is a file in the folder, such as 1-abc.job, with the page's
// address, the script and the device as JSON. What the script found is saved as 1-abc.done.
import WebKit

let folder = URL(fileURLWithPath: CommandLine.arguments[1])
let clock = try! String(contentsOfFile: CommandLine.arguments[2], encoding: .utf8)
let most = Int(CommandLine.arguments[3])!
var open: Set<Device> = []

final class Device: NSObject, WKNavigationDelegate {
    let name: String, script: String, view: WKWebView, window: NSWindow

    init(_ name: String, _ job: [String: Any]) {
        self.name = name
        script = job["script"] as! String
        let about = job["device"] as! [String: Any]
        let size = NSRect(x: 0, y: 0, width: about["width"] as! Int, height: about["height"] as! Int - (about["clock"] as! Int))
        let settings = WKWebViewConfiguration()
        settings.websiteDataStore = .nonPersistent()  // every time is a first visit
        let json = String(data: try! JSONSerialization.data(withJSONObject: about), encoding: .utf8)!
        // Before the page's own code runs, so that it thinks it's on this device.
        let pretend = """
            const DEVICE = \(json);
            Object.defineProperty(navigator, "standalone", { value: DEVICE.app });
            Object.defineProperty(screen, "width", { value: DEVICE.width });
            Object.defineProperty(screen, "height", { value: DEVICE.height });
            if (DEVICE.app) {
                // On an iPhone or iPad, scroll bars take up no space. On a Mac with a mouse, they do.
                const bars = document.createElement("style");
                bars.textContent = "::-webkit-scrollbar { width: 0; height: 0; }";
                document.documentElement.append(bars);
            }
            \(clock)
            """
        settings.userContentController.addUserScript(WKUserScript(source: pretend, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        view = WKWebView(frame: size, configuration: settings)
        // Off the edge of the screen. Without this, pages that can't be seen are slowed down.
        window = NSWindow(contentRect: size.offsetBy(dx: -9000, dy: -9000), styleMask: .borderless, backing: .buffered, defer: false)
        let awake = NSSelectorFromString("_setWindowOcclusionDetectionEnabled:")
        if view.responds(to: awake) { view.perform(awake, with: nil) }
        // The games still play their words and sounds, but nobody hears them. 1 is for the sound.
        let mute = NSSelectorFromString("_setPageMuted:")
        if view.responds(to: mute) {
            typealias Mute = @convention(c) (NSObject, Selector, UInt) -> Void
            unsafeBitCast(view.method(for: mute), to: Mute.self)(view, mute, 1)
        }
        super.init()
        view.navigationDelegate = self
        window.contentView = view
        window.orderBack(nil)
        window.isReleasedWhenClosed = false
        view.load(URLRequest(url: URL(string: job["address"] as! String)!))
    }

    func webView(_ view: WKWebView, didFinish navigation: WKNavigation!) {
        view.callAsyncJavaScript(script, in: nil, in: .page) { result in
            switch result {
            case .success(let value): self.finish(value)
            case .failure(let error): self.finish(["error": "\((error as NSError).userInfo)"])
            }
        }
    }

    func webView(_ view: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        finish(["error": "\(error)"])
    }

    func webViewWebContentProcessDidTerminate(_ view: WKWebView) {
        finish(["error": "the page crashed"])
    }

    func finish(_ value: Any) {
        guard open.remove(self) != nil else { return }
        let data = try! JSONSerialization.data(withJSONObject: value, options: .fragmentsAllowed)
        try! data.write(to: folder.appendingPathComponent(name + ".done"), options: .atomic)
        window.close()
        start()
    }
}

// Takes the next jobs, in the order of their names, while there's room. Changing a job's name takes it, so no other opener can.
func start() {
    guard open.count < most, let files = try? FileManager.default.contentsOfDirectory(atPath: folder.path) else { return }
    for file in files.filter({ $0.hasSuffix(".job") }).sorted() where open.count < most {
        let name = String(file.dropLast(4)), taken = folder.appendingPathComponent(name + ".taken")
        guard (try? FileManager.default.moveItem(at: folder.appendingPathComponent(file), to: taken)) != nil else { continue }
        open.insert(Device(name, try! JSONSerialization.jsonObject(with: Data(contentsOf: taken)) as! [String: Any]))
    }
}

let app = NSApplication.shared
app.setActivationPolicy(.prohibited)  // with .accessory, it takes focus from the app being used
Timer.scheduledTimer(withTimeInterval: 0.03, repeats: true) { _ in
    if getppid() == 1 { exit(0) }  // the tests were stopped
    start()
}
app.run()
