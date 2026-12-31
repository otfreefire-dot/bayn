import UIKit
import UserNotifications

/// Prayer alerts. The page sends every coming alert as `epoch|sound|title|text`; the phone holds at most 64 at a time.
enum Alerts {
    private static let center = UNUserNotificationCenter.current()
    private static let sounds = ["fajr", "dhuhr", "asr", "maghrib", "isha"]

    static func allowed(_ done: @escaping (Bool) -> Void) {
        center.getNotificationSettings { s in
            DispatchQueue.main.async { done([.authorized, .provisional, .ephemeral].contains(s.authorizationStatus)) }
        }
    }

    /// The phone asks only once; after a refusal the way back is the app's page in Settings.
    static func ask(_ done: @escaping () -> Void) {
        center.getNotificationSettings { s in
            if s.authorizationStatus == .denied {
                DispatchQueue.main.async { UIApplication.shared.open(URL(string: UIApplication.openSettingsURLString)!) }
            } else {
                center.requestAuthorization(options: [.alert, .sound]) { _, _ in DispatchQueue.main.async(execute: done) }
            }
        }
    }

    static func plan(_ text: String) {
        let now = Date().timeIntervalSince1970
        var all = text.split(separator: "\n").compactMap { line -> (at: Double, sound: Int, title: String, body: String)? in
            let p = line.split(separator: "|", omittingEmptySubsequences: false).map(String.init)
            guard p.count == 4, let ms = Double(p[0]), let s = Int(p[1]), ms / 1000 > now else { return nil }
            return (ms / 1000, s, p[2], p[3])
        }
        if all.count > 64 { // the page's own last line asks to open the app; move it to just after the last alert that fits
            let end = all[all.count - 1]
            all = Array(all.prefix(63))
            all.append((all[62].at + 3600, end.sound, end.title, end.body))
        }
        center.removeAllPendingNotificationRequests()
        for (i, a) in all.enumerated() {
            let c = UNMutableNotificationContent()
            c.title = a.title
            c.body = a.body
            if sounds.indices.contains(a.sound) { c.sound = UNNotificationSound(named: UNNotificationSoundName(sounds[a.sound] + ".caf")) }
            let parts = Calendar(identifier: .gregorian).dateComponents(in: TimeZone(identifier: "UTC")!, from: Date(timeIntervalSince1970: a.at))
            var d = DateComponents()
            d.calendar = Calendar(identifier: .gregorian); d.timeZone = TimeZone(identifier: "UTC")
            d.year = parts.year; d.month = parts.month; d.day = parts.day; d.hour = parts.hour; d.minute = parts.minute; d.second = parts.second
            center.add(UNNotificationRequest(identifier: "p\(i)", content: c, trigger: UNCalendarNotificationTrigger(dateMatching: d, repeats: false)))
        }
    }
}
