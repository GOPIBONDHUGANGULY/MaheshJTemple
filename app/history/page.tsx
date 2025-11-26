import Navigation from "@/components/navigation"
import PageHeader from "@/components/page-header"
import Footer from "@/components/footer"

export const metadata = {
  title: "Temple History & Significance | Mahesh Jagannath Temple",
  description:
    "Explore the rich history, heritage, and cultural significance of Mahesh Jagannath Temple in Serampore, West Bengal.",
}

export default function HistoryPage() {
  const timelineEvents = [
    {
      year: "18th Century",
      title: "Temple Establishment",
      description:
        "The Mahesh Jagannath Temple was established during this period, growing from a small shrine into a major place of worship.",
    },
    {
      year: "19th Century",
      title: "Expansion & Development",
      description:
        "The temple underwent significant expansion with beautiful architectural additions reflecting traditional temple design principles.",
    },
    {
      year: "Early 20th Century",
      title: "Religious & Cultural Hub",
      description:
        "The temple became a major center for religious activities and cultural celebrations, attracting devotees from across Bengal.",
    },
    {
      year: "Modern Era",
      title: "Contemporary Significance",
      description:
        "Today, the temple continues its tradition of service while embracing modern practices to serve devotees better.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <PageHeader title="Temple History" subtitle="Centuries of devotion, tradition, and spiritual heritage" />

      <main className="max-w-4xl mx-auto px-4 py-16">
        {/* Historical Overview */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-primary mb-6">Our Heritage Journey</h2>
          <p className="text-lg text-foreground/90 leading-relaxed mb-6">
            The Mahesh Jagannath Temple is a testament to the enduring faith and devotion of countless generations.
            Built with deep spiritual conviction, the temple has weathered the passage of time and continues to be a
            beacon of light for all who seek divine blessings.
          </p>
          <p className="text-lg text-foreground/90 leading-relaxed">
            The temple's architecture reflects the intricate craftsmanship and artistic excellence of ancient Hindu
            temple design principles. Every stone, every carving, and every architectural element tells a story of
            dedication to the divine.
          </p>
        </section>

        {/* Timeline */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-primary mb-12">Timeline of Events</h2>

          <div className="space-y-8">
            {timelineEvents.map((event, idx) => (
              <div key={idx} className="flex gap-6">
                {/* Timeline marker */}
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-secondary rounded-full border-4 border-white" />
                  {idx !== timelineEvents.length - 1 && <div className="w-1 h-24 bg-secondary/30 my-4" />}
                </div>

                {/* Event content */}
                <div className="pb-8 flex-1">
                  <div className="temple-card p-6 hover:shadow-lg transition-shadow">
                    <p className="text-secondary font-bold text-sm uppercase tracking-wider mb-2">{event.year}</p>
                    <h3 className="text-xl font-bold text-primary mb-3">{event.title}</h3>
                    <p className="text-foreground/90 leading-relaxed">{event.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cultural Significance */}
        <section className="mb-16 bg-accent/10 p-8 rounded-lg">
          <h2 className="text-3xl font-bold text-primary mb-6">Cultural & Religious Significance</h2>

          <div className="space-y-6 text-foreground/90">
            <h3 className="text-xl font-semibold text-primary">Spiritual Importance</h3>
            <p className="leading-relaxed">
              The temple holds immense spiritual significance in Hindu tradition. It is believed that the divine
              presence of Lord Jagannath manifests in this sacred space, offering blessings and spiritual guidance to
              all who visit with a pure heart.
            </p>

            <h3 className="text-xl font-semibold text-primary mt-8">Cultural Heritage</h3>
            <p className="leading-relaxed">
              Beyond its religious importance, the temple serves as a custodian of rich cultural heritage. Traditional
              rituals, seasonal festivals, and time-honored practices are meticulously preserved and celebrated here,
              keeping ancient traditions alive for future generations.
            </p>

            <h3 className="text-xl font-semibold text-primary mt-8">Community Influence</h3>
            <p className="leading-relaxed">
              The temple has played a pivotal role in shaping the social and cultural fabric of Serampore and
              surrounding areas. It continues to serve as a gathering place for the community, fostering unity,
              compassion, and shared spiritual values.
            </p>

            <h3 className="text-xl font-semibold text-primary mt-8">Architectural Heritage</h3>
            <p className="leading-relaxed">
              The temple's architectural style reflects the masterful craftsmanship of traditional Hindu temple design.
              The intricate carvings, sacred geometry, and thoughtful spatial arrangement create an environment
              conducive to meditation and spiritual contemplation.
            </p>
          </div>
        </section>

        {/* Legends & Stories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-primary mb-6">Sacred Traditions & Beliefs</h2>

          <div className="space-y-6">
            <div className="temple-card p-6 border-l-4 border-secondary">
              <h3 className="text-lg font-bold text-primary mb-3">The Divine Presence</h3>
              <p className="text-foreground/90 leading-relaxed">
                Devotees believe that Lord Jagannath's divine presence manifests in the temple sanctum. Thousands have
                reported experiencing spiritual transformation and receiving blessings through sincere devotion and
                prayer.
              </p>
            </div>

            <div className="temple-card p-6 border-l-4 border-accent">
              <h3 className="text-lg font-bold text-primary mb-3">Festival Celebrations</h3>
              <p className="text-foreground/90 leading-relaxed">
                The temple's festival celebrations, particularly during Rath Yatra and other major occasions, are grand
                affairs that draw thousands of devotees. These festivals commemorate important events in Hindu mythology
                and provide opportunities for communal worship and celebration.
              </p>
            </div>

            <div className="temple-card p-6 border-l-4 border-primary">
              <h3 className="text-lg font-bold text-primary mb-3">Spiritual Practices</h3>
              <p className="text-foreground/90 leading-relaxed">
                Over centuries, the temple has developed specific spiritual practices and rituals aimed at fostering
                devotion and facilitating communication with the divine. These practices are rooted in ancient Hindu
                scriptures and texts.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center py-12 bg-secondary/10 rounded-lg">
          <h2 className="text-2xl font-bold text-primary mb-4">Experience Our Heritage</h2>
          <p className="text-foreground/90 mb-6 max-w-2xl mx-auto">
            Join us in experiencing the rich spiritual heritage and traditions that have defined this sacred temple for
            generations.
          </p>
          <a
            href="/darshan"
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Plan Your Visit
          </a>
        </section>
      </main>

      <Footer />
    </div>
  )
}
