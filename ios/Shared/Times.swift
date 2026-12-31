import Foundation

/// Prayer times worked out by the page and shared with the widget.
struct Times: Codable {
    struct Day: Codable { let h: String; let t: [Double]; let c: [String] }
    let city: String
    let days: [Day]

    static let names = ["الفجر", "الظهر", "العصر", "المغرب", "العشاء"]
    static let store = UserDefaults(suiteName: "group.app.bayn")

    static func load() -> Times? {
        guard let d = store?.data(forKey: "times") else { return nil }
        return try? JSONDecoder().decode(Times.self, from: d)
    }
    /// The first prayer still to come after a moment: its day and its place in the day.
    func next(after now: Date) -> (day: Int, prayer: Int)? {
        for (d, day) in days.enumerated() {
            if let p = day.t.firstIndex(where: { $0 > now.timeIntervalSince1970 }) { return (d, p) }
        }
        return nil
    }
}
