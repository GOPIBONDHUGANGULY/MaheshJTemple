import { Calendar } from "lucide-react"

export default function UpcomingEvents() {
  const events = [
    {
      date: "Dec 12, 2024",
      festival: "Utkal Divas",
      description: "Celebration of Odisha statehood with special rituals",
    },
    {
      date: "Jan 26, 2025",
      festival: "Republic Day",
      description: "Special morning prayers and national flag hoisting",
    },
    {
      date: "Feb 08, 2025",
      festival: "Rath Yatra (Tentative)",
      description: "Magnificent chariot procession of Lord Jagannath",
    },
    {
      date: "Mar 15, 2025",
      festival: "Holi Festival",
      description: "Festival of colors with temple decorations and prayers",
    },
  ]

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">Upcoming Festivals & Events</h2>
          <div className="temple-divider w-20 h-1 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((event, idx) => (
            <div key={idx} className="temple-card p-6 border-l-4 border-secondary hover:shadow-lg transition-shadow">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Calendar className="w-6 h-6 text-secondary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-secondary font-semibold">{event.date}</p>
                  <h3 className="text-lg font-bold text-primary mb-2">{event.festival}</h3>
                  <p className="text-muted-foreground">{event.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="/festivals"
            className="inline-block px-6 py-2 bg-secondary text-white rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
          >
            View Full Calendar
          </a>
        </div>
      </div>
    </section>
  )
}
