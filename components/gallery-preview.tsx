import Link from "next/link"

export default function GalleryPreview() {
  const photos = [
    {
      src: "/ancient-temple-architecture-entrance.jpg",
      alt: "Temple entrance with traditional architecture",
    },
    {
      src: "/temple-deity-statue-lord-jagannath.jpg",
      alt: "Deity statue inside the temple",
    },
    {
      src: "/temple-decoration-festival-celebration.jpg",
      alt: "Festival decorations at the temple",
    },
    {
      src: "/devotees-praying-temple-ritual.jpg",
      alt: "Devotees offering prayers",
    },
    {
      src: "/chariot-procession-rath-yatra.jpg",
      alt: "Chariot procession during Rath Yatra",
    },
    {
      src: "/temple-night-illuminated-lights.jpg",
      alt: "Temple illuminated at night",
    },
  ]

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">Photo Gallery</h2>
          <div className="temple-divider w-20 h-1 mx-auto" />
          <p className="text-muted-foreground mt-4">Glimpses of our sacred temple</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo, idx) => (
            <div key={idx} className="relative h-64 rounded-lg overflow-hidden group cursor-pointer">
              <img
                src={photo.src || "/placeholder.svg"}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/gallery"
            className="inline-block px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  )
}
