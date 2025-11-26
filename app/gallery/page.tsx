"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import PageHeader from "@/components/page-header"
import Footer from "@/components/footer"
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react"

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [filter, setFilter] = useState("all")
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null) // Added state to track which video is being played

  // Function to extract YouTube video ID from URL
  const getYoutubeEmbedUrl = (url: string) => {
    const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)
    return videoId ? `https://www.youtube.com/embed/${videoId[1]}` : null
  }

  // Function to extract YouTube video ID and generate thumbnail URL
  const getYoutubeThumbnail = (url: string) => {
    const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)
    return videoId ? `https://img.youtube.com/vi/${videoId[1]}/maxresdefault.jpg` : "/placeholder.svg"
  }

  const galleryItems = [
    {
      type: "image",
      src: "/images/mahesh(1).webp",
     
      title: ".",
      category: "architecture",
    },
    {
      type: "image",
      src: "/images/mahesh(2).webp",
      
      title: ".",
      category: "deity",
    },
    {
      type: "image",
      src: "/images/mahesh(3).webp",
      
      title: ".",
      category: "festivals",
    },
    {
      type: "image",
      src: "/images/mahesh(4).webp",
      
      title: ".",
      category: "rituals",
    },
    {
      type: "image",
      src: "/images/mahesh(5).webp",
      
      title: ".",
      category: "festivals",
    },
    {
      type: "image",
      src: "/images/mahesh(6).webp",
      
      title: ".",
      category: "architecture",
    },
    {
      type: "image",
      src: "/images/mahesh(7).webp",
      
      title: ".",
      category: "architecture",
    },
    {
      type: "image",
      src: "/images/mahesh(8).webp",
      
      title: ".",
      category: "architecture",
    },
    {
      type: "image",
      src: "/images/mahesh(9).webp",
      
      title: ".",
      category: "architecture",
    },
    {
      type: "image",
      src: "/images/mahesh(10).webp",
      
      title: ".",
      category: "architecture",
    },
    {
      type: "image",
      src: "/images/mahesh(11).webp",
      
      title: ".",
      category: "architecture",
    },
    {
      type: "image",
      src: "/images/mahesh(12).webp",
      
      title: ".",
      category: "architecture",
    },
    {
      type: "video",
      title: "UNKNOWN STORIES OF MAHESH JAGANNATH",
      url: "https://www.youtube.com/watch?v=4wUWgVUrKd0",
      category: "festivals",
    },
    {
      type: "video",
      title: "Morning Aarti Ceremony",
      url: "https://www.youtube.com/watch?v=UTCqTRUIu-I",
      category: "rituals",
    },
  ]

  const categories = [
    { id: "all", label: "All" },
    { id: "architecture", label: "Architecture" },
    { id: "deity", label: "Deity" },
    { id: "festivals", label: "Festivals" },
    { id: "rituals", label: "Rituals" },
  ]

  const filteredItems = filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter)

  const nextImage = () => {
    const imageItems = filteredItems.filter((item) => item.type === "image")
    setCurrentImageIndex((prev) => (prev + 1) % imageItems.length)
  }

  const prevImage = () => {
    const imageItems = filteredItems.filter((item) => item.type === "image")
    setCurrentImageIndex((prev) => (prev - 1 + imageItems.length) % imageItems.length)
  }

  const handleImageClick = (idx: number) => {
    const imageItems = filteredItems.filter((item) => item.type === "image")
    setCurrentImageIndex(imageItems.findIndex((item) => item === filteredItems[idx]))
    setSelectedImage(idx)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <PageHeader title="Photo & Video Gallery" subtitle="Visual moments from our sacred temple and celebrations" />

      <main className="max-w-6xl mx-auto px-4 py-16">
        {/* Filter Buttons */}
        <section className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setFilter(cat.id)
                  setSelectedImage(null)
                  setSelectedVideo(null) // Reset video selection when filter changes
                }}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  filter === cat.id
                    ? "bg-primary text-white shadow-lg"
                    : "bg-white text-primary border-2 border-primary hover:bg-primary/5"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <div key={idx} className="relative group overflow-hidden rounded-lg cursor-pointer">
                {item.type === "image" ? (
                  <>
                    <img
                      src={item.src || "/placeholder.svg"}
                      alt={item.alt}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <button
                      onClick={() => handleImageClick(idx)}
                      className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100"
                    >
                      <span className="text-white text-sm font-semibold">View</span>
                    </button>
                  </>
                ) : (
                  <>
                    <img
                      src={getYoutubeThumbnail(item.url) || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <button
                      onClick={() => setSelectedVideo(item.url)}
                      className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center"
                    >
                      <Play className="w-12 h-12 text-white fill-white" />
                    </button>
                  </>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-white">
                  <p className="font-semibold text-sm">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
            >
              <X size={28} className="text-white" />
            </button>

            <div className="relative w-full max-w-4xl">
              {/* Image Container */}
              <div className="relative">
                {(() => {
                  const imageItems = filteredItems.filter((item) => item.type === "image")
                  return (
                    <>
                      <img
                        src={imageItems[currentImageIndex]?.src || "/placeholder.svg"}
                        alt={imageItems[currentImageIndex]?.alt}
                        className="w-full h-auto rounded-lg"
                      />
                      <div className="text-white text-center mt-4">
                        <h2 className="text-xl font-bold mb-2">{imageItems[currentImageIndex]?.title}</h2>
                        <p className="text-sm text-gray-400">
                          {currentImageIndex + 1} / {imageItems.length}
                        </p>
                      </div>
                    </>
                  )
                })()}
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 bg-white/20 hover:bg-white/40 rounded-full p-2 transition-colors"
              >
                <ChevronLeft size={32} className="text-white" />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 bg-white/20 hover:bg-white/40 rounded-full p-2 transition-colors"
              >
                <ChevronRight size={32} className="text-white" />
              </button>
            </div>
          </div>
        )}

        {selectedVideo && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-6 right-6 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
            >
              <X size={28} className="text-white" />
            </button>

            <div className="w-full max-w-4xl">
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute inset-0 w-full h-full rounded-lg"
                  src={getYoutubeEmbedUrl(selectedVideo)}
                  title="Temple Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}

        {/* Videos Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Featured Videos</h2>
            <div className="temple-divider w-20 h-1 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {galleryItems
              .filter((item) => item.type === "video" && (filter === "all" || item.category === filter))
              .map((video, idx) => (
                <div key={idx} className="temple-card overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative group overflow-hidden bg-black">
                    <img
                      src={getYoutubeThumbnail(video.url) || "/placeholder.svg"}
                      alt={video.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <button
                      onClick={() => setSelectedVideo(video.url)}
                      className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100"
                    >
                      <Play className="w-16 h-16 text-white fill-white" />
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-primary mb-2">{video.title}</h3>
                    <button
                      onClick={() => setSelectedVideo(video.url)}
                      className="inline-block text-secondary hover:text-primary font-semibold text-sm transition-colors"
                    >
                      Play Video →
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* Photo Submission Info */}
        <section className="bg-secondary/10 p-8 rounded-lg">
          <h2 className="text-3xl font-bold text-primary mb-4">Share Your Moments</h2>
          <p className="text-foreground/90 mb-4">
            We love seeing devotees share their spiritual moments at our temple! If you have beautiful photos or videos
            from your visit that you'd like to share on our gallery, please send them to us.
          </p>
          <p className="text-foreground/90 mb-6">
            Email your photos/videos along with a brief description to: <strong>gallery@mahesh-temple.org</strong>
          </p>
          <div className="space-y-2 text-sm text-foreground/80">
            <p>• Photos should be high resolution (2MB or larger)</p>
            <p>• Videos should be in MP4 or MOV format</p>
            <p>• Please include permission for us to share your content</p>
            <p>• Submit your name for photo credits</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
