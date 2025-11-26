import Navigation from "@/components/navigation"
import HeroBanner from "@/components/hero-banner"
import QuickLinks from "@/components/quick-links"
import UpcomingEvents from "@/components/upcoming-events"
import GalleryPreview from "@/components/gallery-preview"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroBanner />
      <QuickLinks />
      <UpcomingEvents />
      <GalleryPreview />
      <Footer />
    </div>
  )
}
