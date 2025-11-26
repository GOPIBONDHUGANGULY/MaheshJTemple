"use client"

export default function HeroBanner() {
  return (
    <div className="relative h-screen bg-gradient-to-b from-secondary/20 to-accent/10 overflow-hidden">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: "url(/images/banner.webp)",
        }}
      />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 text-6xl opacity-10">🕉️</div>
      <div className="absolute bottom-32 right-10 text-5xl opacity-10">✨</div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-between px-4 py-8">
        <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto">{/* Main title */}</div>

        <div className="w-full bg-white rounded-t-3xl shadow-2xl p-4 md:p-6">
          <div className="max-w-4xl mx-auto space-y-3">
            <h1 className="text-3xl md:text-4xl font-bold text-primary leading-tight text-center">
              Mahesh Jagannath Temple
            </h1>

            {/* Divider */}
            <div className="temple-divider w-16 h-1 mx-auto" />

            {/* Subtitle */}
            <p className="text-sm md:text-base text-gray-800 text-justify leading-relaxed">
              Mahesh Jagannath temple is the <b>2nd</b> largest Jagannath temple in the world, established on{" "}
              <b>1396 AD</b> by <b>Drubananda Brahmachari</b>. Later handed to <b>Sri Kamalakara Pippalai</b>. then Kamalakar Pippalai began worshipping the deities of Lord Jagannatha, Baladeva and Subhadra maharani here at Mahesh.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 justify-center pt-2">
              <a
                href="/darshan"
                className="px-6 py-2 bg-primary text-white rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                Darshan Timing
              </a>
              <a
                href="/about"
                className="px-6 py-2 bg-white text-primary border-2 border-primary rounded-lg font-semibold text-sm hover:bg-primary/5 transition-colors"
              >
                Learn About Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-80 left-1/2 transform -translate-x-1/2 animate-bounce z-20"></div>
    </div>
  )
}
