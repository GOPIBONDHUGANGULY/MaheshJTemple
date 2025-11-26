import Navigation from "@/components/navigation"
import PageHeader from "@/components/page-header"
import Footer from "@/components/footer"
import { MapPin, Train, Car, Plane } from "lucide-react"

export const metadata = {
  title: "Temple Map & How to Reach | Mahesh Jagannath Temple",
  description:
    "Get directions to Mahesh Jagannath Temple in Serampore, Hooghly. Learn how to reach us by train, road, and air with landmarks and transport options.",
}

export default function MapPage() {
  const transportOptions = [
    {
      icon: Train,
      title: "By Train",
      details: [
        "Nearest Railway Station: Serampore Railway Station (Howrah-Bardwan line)",
        "Distance: Approximately 3-4 km from the temple",
        "Frequency: Regular trains from Howrah, Sealdah, and other major stations",
        "Travel Time: About 45 minutes from Howrah Railway Station",
        "Local Transport: Auto-rickshaws and taxis available from the station to the temple",
      ],
    },
    {
      icon: Car,
      title: "By Road",
      details: [
        "National Highway: Located on NH12 (Hooghly-Kalna Road)",
        "From Kolkata: Approximately 35-40 km, 1-1.5 hours drive",
        "From Hooghly Town: Approximately 15 km, 30 minutes drive",
        "Major Roads: Connected via GT Road and various national highways",
        "Parking: Free parking available on temple premises for vehicles",
      ],
    },
    {
      icon: Plane,
      title: "By Air",
      details: [
        "Nearest Airport: Kolkata International Airport (Netaji Subhas Chandra Bose)",
        "Distance: Approximately 40-45 km from the temple",
        "Travel Time: 1-1.5 hours by taxi or rental car from airport",
        "Facilities: International and domestic flights available",
        "Ground Transport: Airport taxis, car rentals, and ride-sharing services available",
      ],
    },
  ]

  const landmarks = [
    "Near Serampore College (heritage institution)",
    "Close to Serampore Civic Hospital",
    "Adjacent to local market area",
    "Nearby: Hooghly River (sacred waterway)",
    "Walking distance from Serampore Railway Station",
  ]

  const nearbyPlaces = [
    { name: "Serampore College", distance: "2 km", type: "Educational Institution" },
    { name: "Hooghly River", distance: "1.5 km", type: "Natural Landmark" },
    { name: "Danish Museum", distance: "3 km", type: "Historical Site" },
    { name: "Serampore Garden", distance: "2.5 km", type: "Public Park" },
    { name: "Hooghly District Hospital", distance: "3 km", type: "Medical Facility" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <PageHeader
        title="Temple Map & How to Reach"
        subtitle="Easy directions and travel information to visit our sacred temple"
      />

      <main className="max-w-6xl mx-auto px-4 py-16">
        {/* Quick Location Info */}
        <section className="mb-16 temple-card p-8 border-l-4 border-primary">
          <div className="flex gap-4 mb-6">
            <MapPin className="w-8 h-8 text-primary flex-shrink-0" />
            <div>
              <h2 className="text-2xl font-bold text-primary mb-2">Official Address</h2>
              <address className="text-foreground/90 not-italic space-y-1">
                <p className="font-semibold">Mahesh Jagannath Temple</p>
                <p>Mahesh, Serampore</p>
                <p>Hooghly, West Bengal 712201</p>
                <p>India</p>
                <p className="mt-3">
                  <strong>Phone:</strong> +91 (033) XXXX-XXXX
                </p>
                <p>
                  <strong>Email:</strong> info@mahesh-temple.org
                </p>
              </address>
            </div>
          </div>
        </section>

        {/* Transportation Options */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">How to Reach Us</h2>
            <div className="temple-divider w-20 h-1 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {transportOptions.map((option, idx) => {
              const Icon = option.icon
              return (
                <div key={idx} className="temple-card p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="w-8 h-8 text-secondary" />
                    <h3 className="text-xl font-bold text-primary">{option.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {option.details.map((detail, i) => (
                      <li key={i} className="text-sm text-foreground/90 flex gap-2">
                        <span className="text-accent font-bold flex-shrink-0">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>

        {/* Landmarks & Navigation */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Landmarks & Navigation Aids</h2>
            <div className="temple-divider w-20 h-1 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="temple-card p-6">
              <h3 className="text-xl font-bold text-primary mb-4">Notable Nearby Landmarks</h3>
              <ul className="space-y-3">
                {landmarks.map((landmark, idx) => (
                  <li key={idx} className="flex gap-3 text-foreground/90">
                    <span className="text-secondary font-bold flex-shrink-0">📍</span>
                    <span>{landmark}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="temple-card p-6">
              <h3 className="text-xl font-bold text-primary mb-4">Using Google Maps</h3>
              <p className="text-foreground/90 mb-4">
                Search for "Mahesh Jagannath Temple, Serampore" on Google Maps to get real-time directions, estimated
                travel time, and current traffic conditions.
              </p>
              <p className="text-sm text-muted-foreground">
                You can also use the GPS coordinates and address to navigate using any mapping application of your
                choice.
              </p>
            </div>
          </div>
        </section>

        {/* Nearby Places */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Nearby Places of Interest</h2>
            <div className="temple-divider w-20 h-1 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyPlaces.map((place, idx) => (
              <div key={idx} className="temple-card p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-lg text-primary mb-2">{place.name}</h3>
                <p className="text-sm text-secondary mb-2">Distance: {place.distance}</p>
                <p className="text-sm text-muted-foreground">{place.type}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Map Placeholder */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-primary mb-4">Interactive Map</h2>
            <div className="temple-divider w-20 h-1 mx-auto" />
          </div>

          <div className="temple-card rounded-lg overflow-hidden">
            <iframe
              width="100%"
              height="500"
              frameBorder="0"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.9265851899647!2d88.36890287347303!3d22.75896247939901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f82d8c6a8c8c8d%3A0x8c8c8c8c8c8c8c8c!2sMahesh%2C%20Serampore%2C%20Hooghly%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1234567890"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>

          <div className="mt-6 p-6 bg-secondary/10 rounded-lg">
            <p className="text-foreground/90">
              The map above shows the approximate location of Mahesh Jagannath Temple. For precise directions and
              real-time navigation, please use Google Maps or your preferred GPS application with our address or
              coordinates.
            </p>
          </div>
        </section>

        {/* Travel Tips */}
        <section className="bg-accent/10 p-8 rounded-lg">
          <h2 className="text-3xl font-bold text-primary mb-6">Travel Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-foreground/90">
            <div>
              <h3 className="font-semibold text-primary mb-3">Best Times to Visit</h3>
              <ul className="space-y-2 text-sm">
                <li>• Early morning (5-7 AM) for a peaceful experience</li>
                <li>• Avoid noon hours during summer</li>
                <li>• Evening (5-6 PM) for the beautiful aarti ceremony</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-3">What to Carry</h3>
              <ul className="space-y-2 text-sm">
                <li>• Appropriate footwear (removed at temple entrance)</li>
                <li>• Small offerings like flowers or coconut</li>
                <li>• Water and light refreshments</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
