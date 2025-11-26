"use client"

import type React from "react"

import { useState, type FormEvent } from "react"
import Navigation from "@/components/navigation"
import PageHeader from "@/components/page-header"
import Footer from "@/components/footer"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setSubmitStatus("success")
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
      setTimeout(() => setSubmitStatus("idle"), 5000)
    } catch {
      setSubmitStatus("error")
      setTimeout(() => setSubmitStatus("idle"), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content: "Mahesh, Serampore, Hooghly, West Bengal 712201, India",
      type: "address",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+91 (033) XXXX-XXXX",
      type: "phone",
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@mahesh-temple.org",
      type: "email",
    },
    {
      icon: Clock,
      title: "Office Hours",
      content: "Daily 9:00 AM - 5:00 PM (Closed Mondays)",
      type: "hours",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <PageHeader title="Contact Us" subtitle="We're here to answer your questions and help you with any inquiries" />

      <main className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="temple-card p-8">
              <h2 className="text-3xl font-bold text-primary mb-6">Send us a Message</h2>

              {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-secondary/20 border border-secondary rounded-lg">
                  <p className="text-secondary font-semibold">
                    Thank you for your message! We'll get back to you soon.
                  </p>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-6 p-4 bg-red-100 border border-red-300 rounded-lg">
                  <p className="text-red-700 font-semibold">There was an error. Please try again.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-primary mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-input text-foreground"
                    placeholder="Your name"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-primary mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-input text-foreground"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-primary mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-input text-foreground"
                    placeholder="+91 XXXXXXXXXX"
                  />
                </div>

                {/* Subject Field */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-primary mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-input text-foreground"
                  >
                    <option value="">Select a subject</option>
                    <option value="Darshan Inquiry">Darshan Inquiry</option>
                    <option value="Puja Services">Puja Services</option>
                    <option value="Donations">Donations</option>
                    <option value="Event Inquiry">Event Inquiry</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-primary mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-input text-foreground resize-none"
                    placeholder="Please share your message..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {contactInfo.map((info, idx) => {
              const Icon = info.icon
              return (
                <div key={idx} className="temple-card p-6 hover:shadow-lg transition-shadow">
                  <div className="flex gap-4">
                    <Icon className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-primary mb-2">{info.title}</h3>
                      <p className="text-foreground/90 text-sm leading-relaxed">{info.content}</p>
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Quick Links */}
            <div className="temple-card p-6 bg-secondary/10">
              <h3 className="font-bold text-primary mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="/darshan"
                    className="text-secondary hover:text-primary font-semibold text-sm transition-colors"
                  >
                    Darshan Timings →
                  </a>
                </li>
                <li>
                  <a
                    href="/festivals"
                    className="text-secondary hover:text-primary font-semibold text-sm transition-colors"
                  >
                    Festival Calendar →
                  </a>
                </li>
                <li>
                  <a href="/map" className="text-secondary hover:text-primary font-semibold text-sm transition-colors">
                    How to Reach →
                  </a>
                </li>
                <li>
                  <a
                    href="/gallery"
                    className="text-secondary hover:text-primary font-semibold text-sm transition-colors"
                  >
                    Photo Gallery →
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <section className="mt-16 bg-accent/10 p-8 rounded-lg">
          <h2 className="text-3xl font-bold text-primary mb-6">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-primary mb-3">What are the darshan timings?</h3>
              <p className="text-foreground/90 text-sm">
                Darshan is available from 6:00 AM to 9:00 PM daily. Special timings apply on festivals and holidays.
                Visit our Darshan Timing page for detailed information.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3">Can I book a puja in advance?</h3>
              <p className="text-foreground/90 text-sm">
                Yes, special pujas can be booked in advance. Please contact the temple office or fill out the contact
                form with your requirements.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3">How can I make donations?</h3>
              <p className="text-foreground/90 text-sm">
                Donations can be made at the temple office or through our donation counter. Online donation options are
                also available.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3">Is there parking available?</h3>
              <p className="text-foreground/90 text-sm">
                Yes, free parking is available on the temple premises. We recommend using public transport during
                festivals and peak hours.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
