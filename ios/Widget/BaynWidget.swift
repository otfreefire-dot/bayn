import SwiftUI
import WidgetKit

struct Entry: TimelineEntry { let date: Date; let times: Times? }

struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> Entry { Entry(date: Date(), times: Times.load()) }
    func getSnapshot(in context: Context, completion: @escaping (Entry) -> Void) { completion(placeholder(in: context)) }
    func getTimeline(in context: Context, completion: @escaping (Timeline<Entry>) -> Void) {
        let t = Times.load(), now = Date()
        // it changes at every prayer
        let turns = (t?.days.flatMap(\.t) ?? []).filter { $0 > now.timeIntervalSince1970 }.prefix(30).map { Entry(date: Date(timeIntervalSince1970: $0), times: t) }
        completion(Timeline(entries: [Entry(date: now, times: t)] + turns, policy: .atEnd))
    }
}

private let gold = Color(red: 1, green: 0.812, blue: 0.361), dark = Color(red: 0.169, green: 0.129, blue: 0.027), cream = Color(red: 1, green: 0.965, blue: 0.875)
private let sky = LinearGradient(colors: [Color(red: 0.063, green: 0.106, blue: 0.278), Color(red: 0.114, green: 0.353, blue: 0.278)], startPoint: .topTrailing, endPoint: .bottomLeading)

struct Look: View {
    @Environment(\.widgetFamily) private var family
    let entry: Entry

    var body: some View {
        content
            .foregroundColor(cream)
            .environment(\.layoutDirection, .rightToLeft)
            .modifier(Back())
    }
    @ViewBuilder private var content: some View {
        if let t = entry.times, let n = t.next(after: entry.date) {
            if family == .systemSmall { small(t, n) } else { wide(t, n) }
        } else {
            Text("افتح «بين الصلوات» لتظهر مواقيت الصلاة").font(.subheadline).multilineTextAlignment(.center).frame(maxWidth: .infinity, maxHeight: .infinity)
        }
    }
    private func small(_ t: Times, _ n: (day: Int, prayer: Int)) -> some View {
        VStack(alignment: .leading, spacing: 3) {
            Text("الصلاة القادمة").font(.caption).opacity(0.85)
            Text(Times.names[n.prayer]).font(.system(size: 32, weight: .bold)).foregroundColor(gold)
            Text(t.days[n.day].c[n.prayer]).font(.title3.bold())
            Spacer(minLength: 0)
            Text(t.city).font(.caption).opacity(0.85)
        }.lineLimit(1).minimumScaleFactor(0.7).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
    }
    private func wide(_ t: Times, _ n: (day: Int, prayer: Int)) -> some View {
        let d = t.days[n.day]
        return VStack(spacing: 12) {
            HStack { Text(t.city).bold(); Spacer(); Text(d.h).opacity(0.85) }.font(.subheadline)
            HStack(spacing: 4) {
                ForEach(0..<5, id: \.self) { i in
                    VStack(spacing: 4) {
                        Text(Times.names[i]).font(.footnote.bold())
                        Text(d.c[i].split(separator: " ").first.map(String.init) ?? "").font(.footnote)
                    }
                    .lineLimit(1).minimumScaleFactor(0.7)
                    .frame(maxWidth: .infinity).padding(.vertical, 10)
                    .background(RoundedRectangle(cornerRadius: 14).fill(i == n.prayer ? gold : .clear))
                    .foregroundColor(i == n.prayer ? dark : cream)
                }
            }
        }.frame(maxHeight: .infinity)
    }
}
private struct Back: ViewModifier {
    func body(content: Content) -> some View {
        if #available(iOS 17, *) { content.containerBackground(for: .widget) { sky } } else { content.padding().background(sky) }
    }
}

@main
struct BaynWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "BaynTimes", provider: Provider()) { Look(entry: $0) }
            .configurationDisplayName("مواقيت الصلاة")
            .description("الصلاة القادمة ومواقيت يومك.")
            .supportedFamilies([.systemSmall, .systemMedium])
    }
}
