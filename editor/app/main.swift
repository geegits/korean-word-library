// "Miss Lee's Word Studio", a Mac app that runs the word editor (editor/server.py) and shows it in a window of its own.
// Build it with editor/app/build.sh.
import AppKit
import UniformTypeIdentifiers
import WebKit

let port = ProcessInfo.processInfo.environment["EDITOR_PORT"] ?? "8799"
let address = URL(string: "http://127.0.0.1:\(port)/")!

/// The project is the folder the app is in. If the app has been moved, it's the folder the app was built in.
func findProject() -> URL? {
    let built = Bundle.main.object(forInfoDictionaryKey: "ProjectFolder") as? String ?? ""
    let folders = [Bundle.main.bundleURL.deletingLastPathComponent(), URL(fileURLWithPath: built)]
    return folders.first { FileManager.default.fileExists(atPath: $0.appendingPathComponent("editor/server.py").path) }
}

final class App: NSObject, NSApplicationDelegate, NSWindowDelegate, WKNavigationDelegate, WKUIDelegate, WKDownloadDelegate {
    var editor: WKWebView!
    var server: Process?
    var serverInput: Pipe? // the server stops when this closes, even if the app crashes
    var starts = 0
    var leaving = false

    func applicationDidFinishLaunching(_ note: Notification) {
        makeMenu()
        guard findProject() != nil else {
            return stop("The korean-word-library folder can't be found.", "Put “Miss Lee's Word Studio” back in that folder, then open it again.")
        }
        let settings = WKWebViewConfiguration()
        settings.mediaTypesRequiringUserActionForPlayback = []
        settings.preferences.isElementFullscreenEnabled = true
        settings.preferences.javaScriptCanOpenWindowsAutomatically = true
        let microphone = Microphone { [weak self] message in
            message.webView === self?.editor && message.frameInfo.isMainFrame && message.frameInfo.securityOrigin.host == address.host
        }
        settings.userContentController.addScriptMessageHandler(microphone, contentWorld: .page, name: "microphone")
        editor = makeWindow(settings, title: "Miss Lee's Word Studio", name: "editor", size: NSSize(width: 1180, height: 820))
        connect()
        NSApp.activate(ignoringOtherApps: true)
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ app: NSApplication) -> Bool { true }

    func applicationShouldHandleReopen(_ app: NSApplication, hasVisibleWindows: Bool) -> Bool {
        editor?.window?.makeKeyAndOrderFront(nil)
        return true
    }

    // MARK: the server

    /// Shows the editor once the server answers, starting the server if there isn't one.
    func connect(tries: Int = 0) {
        var request = URLRequest(url: address.appendingPathComponent("api/state"))
        request.timeoutInterval = 120 // an earlier one could still be finishing a publish
        URLSession.shared.dataTask(with: request) { data, _, _ in
            let answer = data.flatMap { try? JSONSerialization.jsonObject(with: $0) } as? [String: Any]
            DispatchQueue.main.async {
                if self.leaving { return }
                if answer?["sets"] != nil {
                    self.editor.load(URLRequest(url: address))
                } else if tries > 100 {
                    self.stop("Miss Lee's Word Studio couldn't start.", "Your words are safe. Ask Claude to check it.")
                } else {
                    if self.server?.isRunning != true { self.startServer() }
                    DispatchQueue.main.asyncAfter(deadline: .now() + 0.15) { self.connect(tries: tries + 1) }
                }
            }
        }.resume()
    }

    func startServer() {
        guard let project = findProject(), starts < 20 else { return }
        starts += 1
        let process = Process(), input = Pipe()
        process.executableURL = URL(fileURLWithPath: "/usr/bin/env")
        process.arguments = ["python3", "editor/server.py"]
        process.currentDirectoryURL = project
        process.environment = ProcessInfo.processInfo.environment.merging(["EDITOR_QUIET": "1", "EDITOR_APP": "1"]) { $1 }
        process.standardInput = input
        process.standardOutput = FileHandle.nullDevice
        process.standardError = FileHandle.nullDevice
        // If it ever stops by itself, start another. The page carries on where it was.
        process.terminationHandler = { ended in
            DispatchQueue.main.asyncAfter(deadline: .now() + 1) {
                if !self.leaving, self.server === ended, self.editor.url != nil { self.startServer() }
            }
        }
        do {
            try process.run()
            (server, serverInput) = (process, input)
        } catch {
            stop("Miss Lee's Word Studio couldn't start.", error.localizedDescription)
        }
    }

    // MARK: windows

    func makeWindow(_ settings: WKWebViewConfiguration, title: String, name: String, size: NSSize) -> WKWebView {
        let window = NSWindow(
            contentRect: NSRect(origin: .zero, size: size),
            styleMask: [.titled, .closable, .miniaturizable, .resizable], backing: .buffered, defer: false)
        let view = WKWebView(frame: .zero, configuration: settings)
        view.navigationDelegate = self
        view.uiDelegate = self
        view.isInspectable = true
        window.title = title
        window.contentView = view
        window.minSize = NSSize(width: 480, height: 400)
        window.isReleasedWhenClosed = false
        window.tabbingMode = .disallowed
        window.delegate = self
        window.center()
        window.setFrameAutosaveName(name) // opens where it was last time
        window.makeKeyAndOrderFront(nil)
        return view
    }

    func windowShouldClose(_ window: NSWindow) -> Bool {
        guard window === editor?.window else {
            (window.contentView as? WKWebView)?.load(URLRequest(url: URL(string: "about:blank")!)) // stops any sound
            return true
        }
        NSApp.terminate(nil)
        return false
    }

    func applicationShouldTerminate(_ app: NSApplication) -> NSApplication.TerminateReply {
        guard !leaving, let editor, editor.url?.host == address.host else { return .terminateNow }
        leaving = true
        var answered = false
        func finish(saved: Bool) {
            if answered { return }
            answered = true
            if saved || confirmLosing() { return app.reply(toApplicationShouldTerminate: true) }
            leaving = false
            app.reply(toApplicationShouldTerminate: false)
        }
        editor.callAsyncJavaScript("return typeof save === 'function' ? await save() : true", in: nil, in: .page) { result in
            finish(saved: (try? result.get()) as? Bool ?? false)
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 8) { finish(saved: false) }
        return .terminateLater
    }

    func applicationWillTerminate(_ note: Notification) {
        leaving = true
        try? serverInput?.fileHandleForWriting.close() // it finishes any publish first
    }

    func confirmLosing() -> Bool {
        let alert = NSAlert()
        alert.messageText = "Your last change hasn't been saved."
        alert.informativeText = "Everything before it is safe. Close anyway?"
        alert.addButton(withTitle: "Keep editing")
        alert.addButton(withTitle: "Close anyway")
        return alert.runModal() == .alertSecondButtonReturn
    }

    func stop(_ message: String, _ details: String) {
        leaving = true
        let alert = NSAlert()
        alert.messageText = message
        alert.informativeText = details
        alert.runModal()
        NSApp.terminate(nil)
    }

    // MARK: what pages ask for

    /// "Preview games" opens a second window.
    func webView(_ view: WKWebView, createWebViewWith settings: WKWebViewConfiguration, for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        makeWindow(settings, title: "Preview games", name: "preview", size: NSSize(width: 1100, height: 780))
    }

    func webViewDidClose(_ view: WKWebView) { view.window?.close() }

    func webView(_ view: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
        if view !== editor, view.url?.host == address.host { view.window?.makeKeyAndOrderFront(nil) }
    }

    func webView(_ view: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        if view === editor, (error as NSError).code != NSURLErrorCancelled { connect() }
    }

    func webViewWebContentProcessDidTerminate(_ view: WKWebView) { view.reload() }

    func webView(_ view: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping @MainActor (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url else { return decisionHandler(.cancel) }
        if action.shouldPerformDownload { return decisionHandler(.download) }
        if ["http", "https"].contains(url.scheme), url.host != address.host {
            NSWorkspace.shared.open(url)
            return decisionHandler(.cancel)
        }
        decisionHandler(.allow)
    }

    func webView(_ view: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping @MainActor ([URL]?) -> Void) {
        let panel = NSOpenPanel()
        panel.allowsMultipleSelection = parameters.allowsMultipleSelection
        panel.allowedContentTypes = [.image]
        panel.prompt = "Add"
        guard let window = view.window else { return completionHandler(nil) }
        panel.beginSheetModal(for: window) { completionHandler($0 == .OK ? panel.urls : nil) }
    }

    /// "Record my voice" uses microphone.swift, so this is only for an older page. macOS asks the first time.
    func webView(_ view: WKWebView, requestMediaCapturePermissionFor origin: WKSecurityOrigin, initiatedByFrame frame: WKFrameInfo, type: WKMediaCaptureType, decisionHandler: @escaping @MainActor (WKPermissionDecision) -> Void) {
        decisionHandler(origin.host == address.host && view === editor && type == .microphone ? .grant : .deny)
    }

    // Worksheets go to Downloads, as in a browser, and Finder shows them.
    var saved: [ObjectIdentifier: URL] = [:]

    func webView(_ view: WKWebView, navigationAction: WKNavigationAction, didBecome download: WKDownload) { download.delegate = self }

    func download(_ download: WKDownload, decideDestinationUsing response: URLResponse, suggestedFilename name: String, completionHandler: @escaping @MainActor (URL?) -> Void) {
        let folder = FileManager.default.urls(for: .downloadsDirectory, in: .userDomainMask)[0]
        let plain = URL(fileURLWithPath: name.replacingOccurrences(of: "/", with: "-"))
        var file = folder.appendingPathComponent(plain.lastPathComponent), n = 2
        while FileManager.default.fileExists(atPath: file.path) {
            file = folder.appendingPathComponent("\(plain.deletingPathExtension().lastPathComponent) \(n).\(plain.pathExtension)")
            n += 1
        }
        saved[ObjectIdentifier(download)] = file
        completionHandler(file)
    }

    func downloadDidFinish(_ download: WKDownload) {
        if let file = saved.removeValue(forKey: ObjectIdentifier(download)) { NSWorkspace.shared.activateFileViewerSelecting([file]) }
    }

    // MARK: menus

    func makeMenu() {
        let bar = NSMenu()
        func add(_ title: String, _ items: [(String, Selector?, String)]) {
            let menu = NSMenu(title: title), holder = NSMenuItem()
            for (name, action, key) in items {
                menu.addItem(name.isEmpty ? .separator() : NSMenuItem(title: name, action: action, keyEquivalent: key))
            }
            holder.submenu = menu
            bar.addItem(holder)
        }
        add("Miss Lee's Word Studio", [("Hide Miss Lee's Word Studio", #selector(NSApplication.hide(_:)), "h"), ("", nil, ""), ("Quit Miss Lee's Word Studio", #selector(NSApplication.terminate(_:)), "q")])
        add("File", [("Close", #selector(NSWindow.performClose(_:)), "w")])
        add("Edit", [
            ("Undo", Selector(("undo:")), "z"), ("Redo", Selector(("redo:")), "Z"), ("", nil, ""),
            ("Cut", #selector(NSText.cut(_:)), "x"), ("Copy", #selector(NSText.copy(_:)), "c"),
            ("Paste", #selector(NSText.paste(_:)), "v"), ("Select All", #selector(NSText.selectAll(_:)), "a"),
        ])
        add("Window", [("Minimise", #selector(NSWindow.performMiniaturize(_:)), "m"), ("Full Screen", #selector(NSWindow.toggleFullScreen(_:)), "f")])
        NSApp.mainMenu = bar
    }
}

let app = NSApplication.shared
let delegate = App()
app.delegate = delegate
app.setActivationPolicy(.regular)
app.run()
