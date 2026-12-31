import AVFoundation
import UIKit
import UserNotifications
import WebKit
import WidgetKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate, UNUserNotificationCenterDelegate {
    func application(_ application: UIApplication, didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        UNUserNotificationCenter.current().delegate = self
        return true
    }

    // an alert also shows while the app is open
    func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent n: UNNotification) async -> UNNotificationPresentationOptions { [.banner, .list, .sound] }
}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    private let page = Page()

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let s = scene as? UIWindowScene else { return }
        window = UIWindow(windowScene: s)
        window?.rootViewController = page
        window?.makeKeyAndVisible()
    }
    func sceneDidBecomeActive(_ scene: UIScene) { page.back() }
}

/// The one screen: the app's own page, read from inside the app.
final class Page: UIViewController, WKScriptMessageHandler, WKNavigationDelegate, WKUIDelegate {
    private var web: WKWebView!
    private var night = true
    private lazy var player = Player { [weak self] m in self?.run("self.AU&&AU.on(\(m))") }

    /// What the page talks to. State is kept on the page side, since it asks for it at once.
    private static let bridge = """
    (()=>{const p=(k,v)=>webkit.messageHandlers.bayn.postMessage({k,v});
    self.AppBar={set:n=>p('bar',!!n)};self.AppPlay={post:s=>p('play',s)};
    self.AppAlerts={st:0,state(){return this.st},plan:s=>p('plan',s),widget:s=>p('widget',s),ask:()=>p('ask',0)}})();
    """

    override func loadView() {
        let c = WKWebViewConfiguration()
        c.setURLSchemeHandler(Files(), forURLScheme: "app")
        c.allowsInlineMediaPlayback = true
        c.mediaTypesRequiringUserActionForPlayback = []
        c.userContentController.addUserScript(WKUserScript(source: Self.bridge, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        c.userContentController.add(self, name: "bayn")
        web = WKWebView(frame: .zero, configuration: c)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.allowsBackForwardNavigationGestures = true
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.isOpaque = false
        web.backgroundColor = UIColor(named: "Night")
        view = web
        open()
    }
    private func open() {
        var u = "app://bayn/index.html"
        #if DEBUG
        if let h = UserDefaults.standard.string(forKey: "hash") { u += "#" + h }
        #endif
        web.load(URLRequest(url: URL(string: u)!))
    }
    override var preferredStatusBarStyle: UIStatusBarStyle { night ? .lightContent : .darkContent }

    private func run(_ js: String) { web.evaluateJavaScript(js, completionHandler: nil) }

    /// Back at the front: the permission may have changed, and the page may have slept through some ayahs.
    func back() {
        Alerts.allowed { ok in self.run("if(self.AppAlerts){AppAlerts.st=\(ok ? 3 : 0);self.alertsBack&&alertsBack()}") }
        player.tell()
    }

    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let b = m.body as? [String: Any], let k = b["k"] as? String else { return }
        let text = b["v"] as? String ?? ""
        switch k {
        case "bar": night = b["v"] as? Bool ?? true; setNeedsStatusBarAppearanceUpdate()
        case "play": player.take(text)
        case "plan": Alerts.plan(text)
        case "ask": Alerts.ask { self.back() }
        case "widget":
            let d = Data(text.utf8)
            if Times.store?.data(forKey: "times") != d { Times.store?.set(d, forKey: "times"); WidgetCenter.shared.reloadAllTimelines() }
        default: break
        }
    }

    // links to other sites and mail open outside
    func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler done: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let u = a.request.url, let s = u.scheme, ["http", "https", "mailto", "tel"].contains(s) else { return done(.allow) }
        if a.navigationType == .linkActivated { UIApplication.shared.open(u) }
        done(.cancel)
    }
    func webView(_ w: WKWebView, createWebViewWith c: WKWebViewConfiguration, for a: WKNavigationAction, windowFeatures f: WKWindowFeatures) -> WKWebView? {
        if let u = a.request.url, u.scheme != "app" { UIApplication.shared.open(u) }
        return nil
    }
    // the system may drop the page of an app left in the background
    func webViewWebContentProcessDidTerminate(_ w: WKWebView) { open() }
    func webView(_ w: WKWebView, didFinish n: WKNavigation!) {
        back()
        #if DEBUG
        if let js = UserDefaults.standard.string(forKey: "js") { DispatchQueue.main.asyncAfter(deadline: .now() + 3) { self.run(js) } }
        #endif
    }
    func webView(_ w: WKWebView, runJavaScriptAlertPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo, completionHandler done: @escaping () -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "تم", style: .default) { _ in done() })
        present(a, animated: true)
    }
    func webView(_ w: WKWebView, runJavaScriptConfirmPanelWithMessage m: String, initiatedByFrame f: WKFrameInfo, completionHandler done: @escaping (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: m, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "نعم", style: .default) { _ in done(true) })
        a.addAction(UIAlertAction(title: "لا", style: .cancel) { _ in done(false) })
        present(a, animated: true)
    }
}

/// Serves the files of the `web` folder at app://bayn/
final class Files: NSObject, WKURLSchemeHandler {
    private let types = ["html": "text/html", "js": "text/javascript", "json": "application/json", "woff2": "font/woff2", "m4a": "audio/mp4", "png": "image/png", "svg": "image/svg+xml", "jpg": "image/jpeg", "webp": "image/webp"]

    func webView(_ w: WKWebView, start t: WKURLSchemeTask) {
        guard let u = t.request.url, let root = Bundle.main.url(forResource: "web", withExtension: nil) else { return t.didFailWithError(URLError(.badURL)) }
        let f = root.appendingPathComponent(u.path).standardizedFileURL
        guard f.path.hasPrefix(root.standardizedFileURL.path), let d = try? Data(contentsOf: f) else {
            t.didReceive(HTTPURLResponse(url: u, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: nil)!)
            return t.didFinish()
        }
        let h = ["Content-Type": types[f.pathExtension] ?? "application/octet-stream", "Content-Length": String(d.count), "Cache-Control": "no-store"]
        t.didReceive(HTTPURLResponse(url: u, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: h)!)
        t.didReceive(d)
        t.didFinish()
    }
    func webView(_ w: WKWebView, stop t: WKURLSchemeTask) {}
}
