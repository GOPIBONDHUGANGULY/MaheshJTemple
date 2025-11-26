import type React from "react"
// Updated metadata and added fonts for the Mahesh Jagannath Temple website
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Mahesh Jagannath Temple | Serampore, Hooghly - Sacred Hindu Temple",
  description:
    "Welcome to Mahesh Jagannath Temple - A sacred temple dedicated to Lord Jagannath in Serampore, Hooghly, West Bengal. Discover our history, rituals, festivals, darshan timings, and spiritual services.",
  generator: "v0.app",
  keywords: [
    "Mahesh Jagannath Temple",
    "Jagannath Temple Serampore",
    "Hooghly Temple",
    "Hindu Temple West Bengal",
    "Rath Yatra",
    "Temple Darshan",
    "Religious Ceremonies",
    "Spiritual Tourism",
    "Serampore",
  ].join(", "),
  authors: [{ name: "Mahesh Jagannath Temple" }],
  creator: "Mahesh Jagannath Temple",
  publisher: "Mahesh Jagannath Temple",
  formatDetection: {
    email: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://mahesh-jagannath-temple.org",
    siteName: "Mahesh Jagannath Temple",
    title: "Mahesh Jagannath Temple | Sacred Temple in Serampore, Hooghly",
    description:
      "Experience the divine grace at Mahesh Jagannath Temple - A sanctuary of spiritual worship, ancient traditions, and timeless devotion.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mahesh Jagannath Temple",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahesh Jagannath Temple | Serampore, Hooghly",
    description: "Sacred temple dedicated to Lord Jagannath with daily rituals, festivals, and spiritual services.",
    images: ["/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://mahesh-jagannath-temple.org",
    languages: {
      "en-IN": "https://mahesh-jagannath-temple.org",
    },
  },
  verification: {
    google: "verification-code-here",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
