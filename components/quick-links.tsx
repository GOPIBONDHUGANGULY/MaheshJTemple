import Link from "next/link"
import { Clock, Book, Calendar, MapPin } from "lucide-react"

export default function QuickLinks() {
  const links = [
    {
      icon: Clock,
      image: "/images/offvan.jpg",
      title: "Anna Bhog",
      description: "You can contact with mahesh jagannath temple authority for any kind of spiritual service for lord.",
      href: "/darshan",
      color: "text-primary",
    },
    {
      icon: Clock,
      image: "/images/offvan.jpg",
      title: "Balya Bhog",
      description: "You can contact with mahesh jagannath temple authority for any kind of spiritual service for lord.",
      href: "/darshan",
      color: "text-primary",
    },
    {
      icon: Clock,
      image: "/images/offvan.jpg",
      title: "Sheetal Bhog",
      description: "You can contact with mahesh jagannath temple authority for any kind of spiritual service for lord.",
      href: "/darshan",
      color: "text-primary",
    },
    {
      icon: Clock,
      image: "/images/ss.jpg",
      title: "Spiritual Service",
      description: "You can contact with mahesh jagannath temple authority for any kind of spiritual service for lord.",
      href: "/darshan",
      color: "text-primary",
    },
    {
      icon: Book,
      image: "/images/lc.jpg",
      title: "Lords Clothing",
      description: "If any devotee wishes to offer clothes to lord then can contact with the temple authority.",
      href: "/history",
      color: "text-secondary",
    },
    {
      icon: Calendar,
      image: "/images/fo.jpg",
      title: "Flag Offering",
      description: "If any devotee wants to offer the flag then can contact with the temple authority.",
      href: "/festivals",
      color: "text-accent",
    },
    {
      icon: MapPin,
      image: "/images/festival-decoration.jpg",
      title: "Flower & Deepa",
      description:
        "Lord Jagannath loves to dressed with the 'Vesha of Lotus', and the lotus is the National Flower of India. One can offer other flowers also.",
      href: "/map",
      color: "text-primary",
    },
    {
      icon: MapPin,
      image: "/images/tulshi.jpg",
      title: "Tulsi & Chandan Offering",
      description:
        "A Tulsi stick is used to burn a lamp for Jagannath, it is like offering the god lakhs of lamps. So offering Tulsi and Chandan is a very holy service.",
      href: "/map",
      color: "text-primary",
    },
    {
      icon: MapPin,
      image: "/images/offvan.jpg",
      title: "Offering Vandara",
      description:
        "Bhandra is essentially and offering made as part of worshipping the lord, especially during festive season.",
      href: "/map",
      color: "text-primary",
    },
    {
      icon: MapPin,
      image: "/images/every-day.jpg",
      title: "Everyday Maha Bhog",
      description:
        "Consumption is cooked on wood (coal does not burn). In cooking, Ganga water, salt and ghee are used (oil is forbidden), all cooking is done in one go.",
      href: "/map",
      color: "text-primary",
    },
    {
      icon: MapPin,
      image: "/images/sanan.jpg",
      title: "Snan & Ratha Yatra Puja",
      description:
        "On the date of the full moon of Jaistha, three idols are brought to the bathing stage and the bathing festival take place.",
      href: "/map",
      color: "text-primary",
    },
    {
      icon: MapPin,
      image: "/images/mahavog.jpg",
      title: "Maha Bhog of Rath Yatra",
      description:
        "Consumption is cooked on wood (coal does not burn). In cooking, Ganga water, salt and ghee are used (oil is forbidden), all cooking is done in one go.",
      href: "/map",
      color: "text-primary",
    },
    {
      icon: MapPin,
      image: "/images/marriage.jpg",
      title: "Marriage",
      description:
        "The marriage performed in a temple is valid in the eyes of laws.Mahesh Jagannath mandir is also an ideal place for marriage.",
      href: "/map",
      color: "text-primary",
    },
    {
      icon: MapPin,
      image: "/images/uponoyonaa.jpg",
      title: "Uponayan",
      description:
        "Upanayana is one of the traditional ritual among brahmins.A sacred thread called yagyopavita is received by the boy during this ceremony.",
      href: "/map",
      color: "text-primary",
    },
    {
      icon: MapPin,
      image: "/images/merfin.jpg",
      title: "Marriage Finalization",
      description:
        "Marriage is a very holy and dedicated ritual so one can finalize marriage date at mahesh jagannath temple.",
      href: "/map",
      color: "text-primary",
    },
    {
      icon: MapPin,
      image: "/images/riceer.jpg",
      title: "Rice Ceremony",
      description:
        "Annaprashan is commonly known as your baby's first feeding or first rice-eating ceremony and called mukhe bhaat in Bengal.",
      href: "/map",
      color: "text-primary",
    },
    {
      icon: MapPin,
      image: "/images/churasl.jpg",
      title: "Churabriddhi",
      description:
        "Churabriddhi is a holy ritual and one can do it in the name of god.You can contact with mahesh jagannath temple for this.",
      href: "/map",
      color: "text-primary",
    },
    {
      icon: MapPin,
      image: "/images/herold.jpg",
      title: "Hair Offering",
      description:
        "Kesh daan or hair donation in a temple is treated as a sacred Hindu ritual during birth, yagyapavit sanskar or marriage or death.",
      href: "/map",
      color: "text-primary",
    },
  ]

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">Services Offering</h2>
          <div className="temple-divider w-20 h-1 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {links.map((link) => {
            const Icon = link.icon
            return (
              <Link
                key={link.href}
                href={link.href}
                className="temple-card p-6 text-center group hover:translate-y-[-8px] transition-all duration-300"
              >
                <div className="mb-4 h-40 overflow-hidden rounded-lg">
                  <img
                    src={link.image || "/placeholder.svg"}
                    alt={link.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <h3 className="font-bold text-lg text-foreground mb-2">{link.title}</h3>
                <p className="text-sm text-muted-foreground">{link.description}</p>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
