import AVFoundation
import MediaPlayer
import UIKit

/// Plays a surah and keeps the lock screen up to date. Two kinds of source: one file for each ayah, or one file for the surah with the time of each ayah.
/// Ayah 0 stands for the basmala before a surah.
final class Player: NSObject {
    private struct Job { var s = 1, a = 0, n = 0, rep = 0, title = "", artist = "", base: String?, id: Int? }
    private struct Span { let from: Double, to: Double }
    private final class Item: AVPlayerItem { var a = 0; var whole = false }

    private let send: (String) -> Void
    private let q = AVQueuePlayer()
    private var job: Job?
    private var on = false, left = 0, run = 0
    private var spans: [Span] = []            // of the surah playing from one file
    private var known: [Int: ([Span], URL)] = [:] // timings already fetched since the app opened, by reciter and surah
    private var clock: Any?, seeking = 0      // while a jump is under way the reported time is still the old one
    private var watch: NSKeyValueObservation?, trouble: NSKeyValueObservation?

    init(send: @escaping (String) -> Void) {
        self.send = send
        super.init()
        watch = q.observe(\.currentItem, options: [.old, .new]) { [weak self] _, _ in DispatchQueue.main.async { self?.moved() } }
        clock = q.addPeriodicTimeObserver(forInterval: CMTime(value: 1, timescale: 10), queue: .main) { [weak self] t in self?.tick(t.seconds) }
        let nc = NotificationCenter.default
        nc.addObserver(self, selector: #selector(interrupted), name: AVAudioSession.interruptionNotification, object: nil)
        nc.addObserver(self, selector: #selector(route), name: AVAudioSession.routeChangeNotification, object: nil)
        nc.addObserver(self, selector: #selector(ended), name: .AVPlayerItemDidPlayToEndTime, object: nil)
        nc.addObserver(self, selector: #selector(broke), name: .AVPlayerItemFailedToPlayToEndTime, object: nil)
        let c = MPRemoteCommandCenter.shared()
        let wire: [(MPRemoteCommand, String)] = [(c.playCommand, "play"), (c.pauseCommand, "pause"), (c.togglePlayPauseCommand, "pp"), (c.nextTrackCommand, "next"), (c.previousTrackCommand, "prev")]
        for (k, name) in wire { k.addTarget { [weak self] _ in self?.press(name); return .success } }
        c.changePlaybackPositionCommand.isEnabled = false
    }

    // MARK: from the page

    func take(_ json: String) {
        guard let o = try? JSONSerialization.jsonObject(with: Data(json.utf8)) as? [String: Any], let cmd = o["cmd"] as? String else { return }
        switch cmd {
        case "start":
            job = Job(s: o["s"] as? Int ?? 1, a: o["a"] as? Int ?? 0, n: o["n"] as? Int ?? 0, rep: o["rep"] as? Int ?? 0,
                      title: o["title"] as? String ?? "", artist: o["artist"] as? String ?? "", base: o["src"] as? String, id: o["src"] as? Int)
            start(job!.a)
        case "rep": job?.rep = o["rep"] as? Int ?? 0; left = job?.rep ?? 0
        default: press(cmd)
        }
    }

    private func press(_ k: String) {
        guard let j = job else { return }
        switch k {
        case "pp": press(on ? "pause" : "play")
        case "play": if !on { if q.currentItem == nil { start(j.a) } else { on = true; wake(); q.play(); tell() } }
        case "pause": on = false; q.pause(); tell()
        case "next": if j.a < j.n { start(j.a + 1) }
        case "prev": start(max(1, j.a - 1))
        case "stop":
            run += 1; on = false; job = nil; q.pause(); q.removeAllItems()
            MPNowPlayingInfoCenter.default().nowPlayingInfo = nil
            try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
        default: break
        }
    }

    // MARK: playing

    private func wake() {
        let s = AVAudioSession.sharedInstance()
        try? s.setCategory(.playback, mode: .spokenAudio)
        try? s.setActive(true)
    }

    private func start(_ a: Int) {
        guard var j = job else { return }
        run += 1
        let mine = run
        j.a = a; job = j; on = true
        left = a > 0 ? j.rep : 0
        wake()
        // same surah file already open: only move in it
        if a > 0, let c = q.currentItem as? Item, c.whole, spans.count >= a, c.status != .failed {
            seek(a); q.play(); tell(); return
        }
        q.pause(); q.removeAllItems(); spans = []
        tell()
        guard let id = j.id else { q.actionAtItemEnd = .advance; add(a); follow(); q.play(); return }
        timings(id, j.s) { r in
            guard mine == self.run else { return }
            guard let (sp, url) = r, sp.count >= j.n else { return self.fail() }
            if a > 0 { self.open(url, sp, a); return }
            // the surah files begin at the first ayah, so the basmala comes from al-Fatiha
            self.timings(id, 1) { f in
                guard mine == self.run else { return }
                guard let (fs, fu) = f, let b = fs.first else { return self.fail() }
                self.spans = sp
                self.q.actionAtItemEnd = .advance
                let i = Item(url: fu); i.a = 0
                i.forwardPlaybackEndTime = CMTime(seconds: b.to, preferredTimescale: 1000)
                i.seek(to: CMTime(seconds: b.from, preferredTimescale: 1000), completionHandler: nil)
                self.q.insert(i, after: nil)
                let w = Item(url: url); w.a = 1; w.whole = true
                self.q.insert(w, after: i)
                self.q.play()
            }
        }
    }

    private func open(_ url: URL, _ sp: [Span], _ a: Int) {
        spans = sp
        q.actionAtItemEnd = .advance
        let w = Item(url: url); w.a = a; w.whole = true
        q.insert(w, after: nil)
        if a > 1 { seek(a) }
        q.play()
    }
    private func seek(_ a: Int) {
        seeking += 1
        q.seek(to: CMTime(seconds: spans[a - 1].from, preferredTimescale: 1000), toleranceBefore: .zero, toleranceAfter: .zero) { [weak self] _ in DispatchQueue.main.async { self?.seeking -= 1 } }
    }

    /// One file for each ayah: put an ayah at the end of the queue.
    private func add(_ a: Int) {
        guard let j = job, let base = j.base, let u = URL(string: base + (a == 0 ? "001001" : String(format: "%03d%03d", j.s, a)) + ".mp3") else { return }
        let i = Item(url: u); i.a = a
        q.insert(i, after: nil)
    }
    /// What comes after the last one in the queue: the same ayah again, or the next.
    private func follow() {
        guard let j = job, j.base != nil, let l = q.items().last as? Item else { return }
        if l.a > 0, left > 1 { left -= 1; add(l.a) } else if l.a < j.n { left = j.rep; add(l.a + 1) }
    }

    private func moved() {
        guard job != nil, on, let c = q.currentItem as? Item else { return }
        trouble = c.observe(\.status) { [weak self] i, _ in if i.status == .failed { DispatchQueue.main.async { self?.fail() } } }
        if c.status == .failed { return fail() }
        if job!.a != c.a, !c.whole || job!.a == 0 { job!.a = c.a; if c.whole { left = job!.rep } }
        if q.items().count < 2 { follow() }
        tell()
    }

    /// Inside a whole surah: notice the next ayah, or go back for a repeat.
    private func tick(_ t: Double) {
        guard on, seeking == 0, let j = job, j.a > 0, let c = q.currentItem as? Item, c.whole, spans.count >= j.a else { return }
        if j.a < spans.count, t >= spans[j.a].from - 0.02 {
            if left > 1 { left -= 1; seek(j.a); return }
            job!.a = (spans.lastIndex { $0.from - 0.02 <= t } ?? 0) + 1
            left = j.rep; tell()
        }
    }

    @objc private func ended(_ n: Notification) {
        guard let i = n.object as? Item else { return }
        DispatchQueue.main.async {
            guard let j = self.job, self.on else { return }
            if i.whole, self.left > 1, j.a == self.spans.count {
                self.left -= 1
                let l = self.left
                self.start(j.a); self.left = l
            } else if i.a == j.n || i.whole, self.left <= 1 || i.whole, self.q.items().filter({ $0 !== i }).isEmpty { self.finish() }
        }
    }
    private func finish() {
        run += 1; on = false; q.removeAllItems()
        say(["end": true])
        if let j = job { job?.a = j.s == 1 || j.s == 9 ? 1 : 0 }
        show()
    }
    private func fail() {
        guard on else { return }
        run += 1; on = false; q.pause(); q.removeAllItems()
        say(["fail": true]); show()
    }
    @objc private func broke(_ n: Notification) { DispatchQueue.main.async { if n.object is Item { self.fail() } } }

    // MARK: the phone around us

    @objc private func interrupted(_ n: Notification) {
        guard let k = n.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt else { return }
        let o = n.userInfo?[AVAudioSessionInterruptionOptionKey] as? UInt ?? 0
        DispatchQueue.main.async {
            if k == AVAudioSession.InterruptionType.began.rawValue { if self.on { self.press("pause"); self.held = true } }
            else { if self.held, AVAudioSession.InterruptionOptions(rawValue: o).contains(.shouldResume) { self.press("play") }; self.held = false }
        }
    }
    private var held = false
    @objc private func route(_ n: Notification) { // headphones pulled out
        guard n.userInfo?[AVAudioSessionRouteChangeReasonKey] as? UInt == AVAudioSession.RouteChangeReason.oldDeviceUnavailable.rawValue else { return }
        DispatchQueue.main.async { if self.on { self.press("pause") } }
    }

    // MARK: telling

    func tell() { say([:]); show() }
    private func say(_ more: [String: Any]) {
        guard let j = job else { return }
        var m: [String: Any] = ["s": j.s, "a": j.a, "on": on]
        m.merge(more) { $1 }
        #if DEBUG
        note("\(m) at \(String(format: "%.2f", q.currentTime().seconds)) \(q.timeControlStatus.rawValue)")
        #endif
        if let d = try? JSONSerialization.data(withJSONObject: m) { send(String(decoding: d, as: UTF8.self)) }
    }
    private static let art: MPMediaItemArtwork? = UIImage(named: "art").map { i in MPMediaItemArtwork(boundsSize: i.size) { _ in i } }
    private func show() {
        guard let j = job else { return }
        var i: [String: Any] = [MPMediaItemPropertyTitle: j.title + (j.a > 0 ? "، الآية \(j.a)" : ""), MPMediaItemPropertyArtist: j.artist,
                                MPMediaItemPropertyAlbumTitle: "بين الصلوات", MPNowPlayingInfoPropertyPlaybackRate: on ? 1.0 : 0.0]
        i[MPMediaItemPropertyArtwork] = Self.art
        MPNowPlayingInfoCenter.default().nowPlayingInfo = i
        MPNowPlayingInfoCenter.default().playbackState = on ? .playing : .paused
    }

    // MARK: timings

    private struct Reply: Decodable {
        struct File: Decodable { let audio_url: String; let timestamps: [Stamp] }
        struct Stamp: Decodable { let verse_key: String; let timestamp_from: Double; let timestamp_to: Double }
        let audio_file: File
    }
    private func timings(_ id: Int, _ s: Int, _ done: @escaping (([Span], URL)?) -> Void) {
        let key = id * 1000 + s
        if let k = known[key] { return done(k) }
        let u = URL(string: "https://api.quran.com/api/v4/chapter_recitations/\(id)/\(s)?segments=true")!
        URLSession.shared.dataTask(with: u) { d, _, _ in
            var r: ([Span], URL)?
            if let d, let f = try? JSONDecoder().decode(Reply.self, from: d).audio_file, let url = URL(string: f.audio_url) {
                r = (f.timestamps.map { Span(from: $0.timestamp_from / 1000, to: $0.timestamp_to / 1000) }, url)
            }
            DispatchQueue.main.async { if let r { self.known[key] = r }; done(r) }
        }.resume()
    }

    #if DEBUG
    private func note(_ t: String) {
        let f = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0].appendingPathComponent("player.txt")
        let old = (try? String(contentsOf: f, encoding: .utf8)) ?? ""
        try? (old + "\(Date().timeIntervalSince1970) \(t)\n").write(to: f, atomically: true, encoding: .utf8)
    }
    #endif
}
