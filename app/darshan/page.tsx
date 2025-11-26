import Navigation from "@/components/navigation"
import PageHeader from "@/components/page-header"
import Footer from "@/components/footer"
import { Clock, AlertCircle } from "lucide-react"

export const metadata = {
  title: "Darshan & Puja Timing | Mahesh Jagannath Temple",
  description:
    "Daily darshan and puja timings at Mahesh Jagannath Temple. Plan your visit with our comprehensive schedule for morning and evening worship.",
}

export default function DarshanPage() {
  const regularTimings = [
    {
      name: "Mangala Aarti (Morning Prayers)",
      time: "5:00 AM - 6:00 AM",
      description: "The first worship of the day, invoking divine blessings at the break of dawn.",
      best_time: "Early arrivals recommended",
    },
    {
      name: "Morning Darshan",
      time: "6:00 AM - 12:00 PM",
      description: "Extended morning viewing period for devotees. A peaceful time for spiritual communion.",
      best_time: "7:00 AM - 9:00 AM",
    },
    {
      name: "Midday Aarti",
      time: "12:00 PM - 1:00 PM",
      description: "Noon worship with sacred fire offerings and ceremonial devotion.",
      best_time: "12:15 PM - 12:45 PM",
    },
    {
      name: "Afternoon Darshan",
      time: "1:00 PM - 5:00 PM",
      description: "Afternoon viewing period. Less crowded than morning hours.",
      best_time: "2:00 PM - 4:00 PM",
    },
    {
      name: "Evening Aarti",
      time: "5:00 PM - 6:30 PM",
      description: "The most vibrant and visually beautiful ceremony with oil lamps and incense.",
      best_time: "5:15 PM - 6:00 PM",
    },
    {
      name: "Shayan Aarti (Night Prayers)",
      time: "8:00 PM - 9:00 PM",
      description: "The final prayer of the day, bidding peaceful goodnight to the deity.",
      best_time: "8:15 PM - 8:45 PM",
    },
  ]

  const specialTimings = [
    {
      day: "Sundays & Holidays",
      timing: "Extended hours from 5:00 AM to 9:30 PM",
      details: "Increased devotee participation with additional priestly services.",
    },
    {
      day: "Full Moon (Purnima)",
      timing: "Special prayers from 6:00 AM to 10:00 PM",
      details: "Dedicated rituals and extended darshan for this auspicious day.",
    },
    {
      day: "New Moon (Amavasya)",
      timing: "5:00 AM to 9:00 PM",
      details: "Special ceremonies honoring this spiritually significant day.",
    },
    {
      day: "Festival Days",
      timing: "24-hour access (exact hours vary)",
      details: "Continuous worship throughout the day with community celebrations.",
    },
  ]

  const pujaServices = [
    {
      name: "Rudrabhisheka",
      duration: "1.5 hours",
      cost: "₹501 - ₹1,001",
      description:
        "Sacred abhisheka (ritual bathing) of Lord Shiva performed with water, milk, yogurt, honey, and other auspicious substances.",
      benefits: "Bestows health, prosperity, and inner peace",
    },
    {
      name: "Archana (Hymn Recitation)",
      duration: "45 minutes",
      cost: "₹251 - ₹501",
      description: "Recitation of sacred hymns and names of the deity with flower offerings.",
      benefits: "Personal blessings and spiritual connection",
    },
    {
      name: "Homam (Fire Ritual)",
      duration: "2 hours",
      cost: "₹1,001 - ₹2,001",
      description: "Sacred fire ritual performed by qualified priests with sacred mantras and offerings.",
      benefits: "Purification and fulfillment of specific desires",
    },
    {
      name: "Prayers for Special Occasions",
      duration: "Varies",
      cost: "As per custom",
      description: "Customized prayers for birthdays, anniversaries, housewarmings, and other special occasions.",
      benefits: "Blessings for specific life events",
    },
  ]

  const tipsForVisitors = [
    "Arrive at least 15 minutes before the aarti you wish to attend.",
    "Dress modestly and respectfully in clean clothing.",
    "Remove shoes before entering the sanctum (lockers available).",
    "Photography without flash is allowed in most areas. Check signage.",
    "Maintain silence and reverence inside the temple.",
    "During festivals, arrive very early to secure good viewing spots.",
    "Bring offerings like flowers, coconut, or prasad if desired.",
    "Mobile phones should be on silent mode.",
    "Elderly and children need assistance during crowded times.",
    "Parking is available; arrive by public transport if possible.",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <PageHeader
        title="Darshan & Puja Timings"
        subtitle="Plan your visit to experience the divine at the right moment"
      />

      <main className="max-w-6xl mx-auto px-4 py-16">
        {/* Quick Info Alert */}
        <div className="bg-secondary/10 border-l-4 border-secondary p-6 rounded mb-12">
          <div className="flex gap-3">
            <AlertCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-primary mb-2">Temple Status</p>
              <p className="text-foreground/90">
                The temple is open year-round. Timings may vary during major festivals and special occasions. Please
                contact us for updated schedules.
              </p>
            </div>
          </div>
        </div>

        {/* Regular Darshan Timings */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Regular Darshan Timings</h2>
            <div className="temple-divider w-20 h-1 mx-auto" />
          </div>

          <div className="space-y-4">
            {regularTimings.map((timing, idx) => (
              <div key={idx} className="temple-card p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex gap-3 flex-shrink-0">
                    <Clock className="w-6 h-6 text-secondary mt-0.5" />
                    <div>
                      <h3 className="font-bold text-lg text-primary">{timing.name}</h3>
                      <p className="text-secondary font-semibold text-sm">{timing.time}</p>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-foreground/90 mb-2">{timing.description}</p>
                    <p className="text-sm text-muted-foreground">
                      <strong>Best Time:</strong> {timing.best_time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Special Timings */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Special Timings</h2>
            <div className="temple-divider w-20 h-1 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {specialTimings.map((timing, idx) => (
              <div key={idx} className="temple-card p-6 border-t-4 border-accent hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-xl text-primary mb-2">{timing.day}</h3>
                <p className="text-secondary font-semibold mb-3">{timing.timing}</p>
                <p className="text-foreground/90">{timing.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Puja Services */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Special Puja Services</h2>
            <div className="temple-divider w-20 h-1 mx-auto" />
            <p className="text-foreground/80 mt-4">
              We offer customized puja services for individual and family worship
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pujaServices.map((puja, idx) => (
              <div key={idx} className="temple-card p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-lg text-primary mb-2">{puja.name}</h3>

                <div className="space-y-3 mb-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-semibold text-foreground">{puja.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cost:</span>
                    <span className="font-semibold text-secondary">{puja.cost}</span>
                  </div>
                </div>

                <p className="text-foreground/90 text-sm mb-3">{puja.description}</p>

                <div className="bg-secondary/10 p-3 rounded">
                  <p className="text-xs font-semibold text-primary mb-1">Benefits:</p>
                  <p className="text-sm text-foreground/80">{puja.benefits}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-accent/10 rounded-lg">
            <p className="text-foreground/90">
              <strong>To book a special puja:</strong> Please contact the temple office in advance to discuss your
              requirements. Priests are available for personalized consultations and will guide you through the entire
              process. Phone: +91 (033) XXXX-XXXX or visit the Contact page.
            </p>
          </div>
        </section>

        {/* Visitor Tips */}
        <section className="bg-secondary/10 p-8 rounded-lg">
          <h2 className="text-3xl font-bold text-primary mb-6">Tips for Visitors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tipsForVisitors.map((tip, idx) => (
              <div key={idx} className="flex gap-3">
                <span className="text-accent font-bold flex-shrink-0">✓</span>
                <p className="text-foreground/90">{tip}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
