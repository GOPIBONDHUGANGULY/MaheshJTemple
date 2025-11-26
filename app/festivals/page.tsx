import Navigation from "@/components/navigation"
import PageHeader from "@/components/page-header"
import Footer from "@/components/footer"
import { Calendar } from "lucide-react"

export const metadata = {
  title: "Festivals & Rituals | Mahesh Jagannath Temple",
  description:
    "Discover major festivals and rituals celebrated at Mahesh Jagannath Temple throughout the year including Rath Yatra and seasonal celebrations.",
}

export default function FestivalsPage() {
  const festivals = [
    {
      name: "Rath Yatra",
      date: "June/July (Ashadha month)",
      importance: "Supreme",
      description:
        "The most important festival where Lord Jagannath embarks on a divine chariot journey. Thousands of devotees gather to witness the magnificent procession, pulling the massive chariot through the streets with great devotion.",
      rituals: ["Chariot Construction", "Formal Procession", "Community Participation", "Evening Prayers"],
      icon: "🛞",
    },
    {
      name: "Snana Yatra (Bathing Festival)",
      date: "May/June (Jyestha month)",
      importance: "High",
      description:
        "The ceremonial bathing of the deity with sacred water and herbs. After this ritual, the idol undergoes a period of rest and meditation, a practice steeped in spiritual significance.",
      rituals: ["Sacred Bathing", "Use of Medicinal Herbs", "Priestly Rituals", "Devotee Participation"],
      icon: "🚿",
    },
    {
      name: "Diwali (Deepavali)",
      date: "October/November (Kartik month)",
      importance: "High",
      description:
        "The Festival of Lights celebrated with great enthusiasm. The temple is illuminated with oil lamps and decorations, symbolizing the victory of light over darkness and good over evil.",
      rituals: ["Temple Illumination", "Oil Lamp Lighting", "Festive Prayers", "Distribution of Sweets"],
      icon: "💡",
    },
    {
      name: "Holi Festival",
      date: "March (Phalgun month)",
      importance: "High",
      description:
        "The Festival of Colors celebrated to mark the arrival of spring. The temple resonates with vibrant colors, songs, and the joyous spirit of renewal and new beginnings.",
      rituals: ["Color Celebrations", "Bonfires", "Community Feast", "Prayers for New Year"],
      icon: "🎨",
    },
    {
      name: "Navratri & Durga Puja",
      date: "September/October (Ashwin month)",
      importance: "High",
      description:
        "Nine nights of celebration honoring the divine feminine energy. Special prayers and rituals are performed to invoke the blessings of Goddess Durga and her various manifestations.",
      rituals: ["Nightly Prayers", "Sacred Chanting", "Ritual Offerings", "Community Programs"],
      icon: "👑",
    },
    {
      name: "Makar Sankranti",
      date: "January 14 (Makar Sankranti)",
      importance: "Medium",
      description:
        "Celebrated to mark the beginning of spring season and the sun's northward journey. This auspicious day involves prayers for good harvest and general well-being.",
      rituals: ["Morning Prayers", "Harvest Offerings", "Tilak Ceremony", "Community Service"],
      icon: "☀️",
    },
  ]

  const dailyRituals = [
    {
      time: "5:00 AM - 6:00 AM",
      ritual: "Mangala Aarti",
      description: "The first worship of the day, offering prayers to welcome the auspicious morning.",
    },
    {
      time: "6:00 AM - 8:00 AM",
      ritual: "Morning Darshan",
      description: "Devotees gather for the morning viewing of the deity, a time of peaceful spiritual communion.",
    },
    {
      time: "12:00 PM - 1:00 PM",
      ritual: "Midday Aarti",
      description: "The noon worship with sacred fire offerings and ceremonial devotion.",
    },
    {
      time: "5:00 PM - 6:30 PM",
      ritual: "Evening Aarti",
      description:
        "Evening prayers with oil lamps and incense, a visually beautiful and spiritually uplifting ceremony.",
    },
    {
      time: "8:00 PM - 9:00 PM",
      ritual: "Shayan Aarti",
      description: "The final prayer of the day, bidding goodnight to the deity with peaceful devotion.",
    },
  ]

  const monthlyCalendar = [
    { month: "January", events: ["Makar Sankranti (14th)", "Monthly Puja"] },
    { month: "February", events: ["Vasant Panchami", "Monthly Puja"] },
    { month: "March", events: ["Holi Festival", "Monthly Puja"] },
    { month: "April", events: ["Ram Navami", "Monthly Puja"] },
    { month: "May", events: ["Snana Yatra (Bathing Festival)", "Monthly Puja"] },
    { month: "June", events: ["Rath Yatra (Chariot Festival)", "Monthly Puja"] },
    { month: "July", events: ["Rath Yatra Continuation", "Monthly Puja"] },
    { month: "August", events: ["Janmashtami", "Monthly Puja"] },
    { month: "September", events: ["Navratri Begins", "Monthly Puja"] },
    { month: "October", events: ["Durga Puja", "Diwali Preparations", "Monthly Puja"] },
    { month: "November", events: ["Diwali Festival", "Monthly Puja"] },
    { month: "December", events: ["Winter Celebrations", "Monthly Puja"] },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <PageHeader
        title="Festivals & Rituals"
        subtitle="Experience the spiritual celebrations and sacred ceremonies throughout the year"
      />

      <main className="max-w-6xl mx-auto px-4 py-16">
        {/* Major Festivals */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Major Festivals</h2>
            <div className="temple-divider w-20 h-1 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {festivals.map((festival, idx) => (
              <div
                key={idx}
                className="temple-card p-6 hover:shadow-lg transition-all duration-300 border-t-4 border-secondary"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-4xl mb-2">{festival.icon}</p>
                    <h3 className="text-2xl font-bold text-primary">{festival.name}</h3>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      festival.importance === "Supreme"
                        ? "bg-secondary text-white"
                        : festival.importance === "High"
                          ? "bg-accent text-primary"
                          : "bg-secondary/20 text-secondary"
                    }`}
                  >
                    {festival.importance}
                  </span>
                </div>

                <p className="text-sm font-semibold text-secondary mb-3">{festival.date}</p>
                <p className="text-foreground/90 leading-relaxed mb-4">{festival.description}</p>

                <div>
                  <p className="font-semibold text-primary mb-2">Key Rituals:</p>
                  <ul className="space-y-1">
                    {festival.rituals.map((ritual, i) => (
                      <li key={i} className="text-sm text-foreground/80 flex gap-2">
                        <span className="text-secondary">✓</span>
                        <span>{ritual}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Daily Rituals */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Daily Rituals & Aarti</h2>
            <div className="temple-divider w-20 h-1 mx-auto" />
          </div>

          <div className="space-y-4">
            {dailyRituals.map((ritual, idx) => (
              <div key={idx} className="temple-card p-6 border-l-4 border-secondary hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-6 h-6 text-secondary flex-shrink-0" />
                    <div>
                      <p className="font-bold text-primary">{ritual.ritual}</p>
                      <p className="text-sm text-secondary">{ritual.time}</p>
                    </div>
                  </div>
                  <p className="text-foreground/90 md:text-right flex-1">{ritual.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Yearly Calendar */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Yearly Calendar</h2>
            <div className="temple-divider w-20 h-1 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {monthlyCalendar.map((item, idx) => (
              <div key={idx} className="temple-card p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-lg text-primary mb-4 border-b border-secondary pb-2">{item.month}</h3>
                <ul className="space-y-2">
                  {item.events.map((event, i) => (
                    <li key={i} className="text-sm text-foreground/90 flex gap-2">
                      <span className="text-accent font-bold">•</span>
                      <span>{event}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Spiritual Significance */}
        <section className="bg-secondary/10 p-8 rounded-lg">
          <h2 className="text-3xl font-bold text-primary mb-6">The Significance of Our Celebrations</h2>
          <div className="space-y-4 text-foreground/90 leading-relaxed">
            <p>
              Every ritual and festival celebrated at our temple is deeply rooted in ancient Hindu philosophy and
              spiritual wisdom. These celebrations serve multiple purposes: they honor the divine, bring communities
              together, mark important events in the spiritual calendar, and provide opportunities for personal
              spiritual growth.
            </p>
            <p>
              The timing of festivals is based on the lunar calendar, connecting our celebrations to the natural rhythms
              of the universe. This alignment is believed to amplify the spiritual benefits of our rituals and create a
              harmonious connection between the individual, the temple, and the cosmos.
            </p>
            <p>
              All are welcome to participate in our festivals and daily rituals. Whether you are a lifelong devotee or a
              curious visitor, you will find a warm welcome and an atmosphere conducive to spiritual exploration and
              growth.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
