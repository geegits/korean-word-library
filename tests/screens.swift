// Opens the website at each device's size, in Safari's engine, and runs screens.js in it. Used by test_screens.py.
// Arguments: the page's address, screens.js, the devices as JSON, and clock.js. Prints what screens.js found on each, as JSON.
import WebKit

let address = URL(string: CommandLine.arguments[1])!
let rules = try! String(contentsOfFile: CommandLine.arguments[2], encoding: .utf8)
let devices = try! JSONSerialization.jsonObject(with: Data(CommandLine.arguments[3].utf8)) as! [[String: Any]]
let clock = try! String(contentsOfFile: CommandLine.arguments[4], encoding: .utf8)
var found: [String: Any] = [:]

final class Device: NSObject, WKNavigationDelegate {
    let about: [String: Any], view: WKWebView, window: NSWindow

    init(_ about: [String: Any]) {
        self.about = about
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
        view.load(URLRequest(url: address))
    }

    func webView(_ view: WKWebView, didFinish navigation: WKNavigation!) {
        view.callAsyncJavaScript(rules, in: nil, in: .page) { result in
            switch result {
            case .success(let value): self.finish(value)
            case .failure(let error): self.finish(["error": "\((error as NSError).userInfo)"])
            }
        }
    }

    func finish(_ value: Any) {
        found[about["name"] as! String] = value
        guard found.count == devices.count else { return }
        print(String(data: try! JSONSerialization.data(withJSONObject: found), encoding: .utf8)!)
        exit(0)
    }
}

let app = NSApplication.shared
app.setActivationPolicy(.prohibited)  // with .accessory, it takes focus from the app being used
let open = devices.map(Device.init)
app.run()
