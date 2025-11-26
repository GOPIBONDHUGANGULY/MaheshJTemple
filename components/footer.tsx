import Link from "next/link"
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Temple Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-secondary">Mahesh Jagannath Temple</h3>
            <p className="text-white/80 text-sm mb-4">
              A sacred sanctuary dedicated to Lord Jagannath in Serampore, preserving ancient traditions and spiritual
              devotion.
            </p>
            <div className="text-xs text-white/60">© 2025 Mahesh Jagannath Temple. All rights reserved.</div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-accent">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "About", href: "/about" },
                { label: "Darshan", href: "/darshan" },
                { label: "Festivals", href: "/festivals" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 hover:text-secondary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-accent">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex gap-2 text-white/80">
                <MapPin size={18} className="text-secondary flex-shrink-0 mt-0.5" />
                <span>Mahesh, Serampore, Hooghly, West Bengal 712201</span>
              </div>
              <div className="flex gap-2 text-white/80">
                <Phone size={18} className="text-secondary flex-shrink-0" />
                <span>+91 (033) XXXX-XXXX</span>
              </div>
              <div className="flex gap-2 text-white/80">
                <Mail size={18} className="text-secondary flex-shrink-0" />
                <span>info@mahesh-temple.org</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold mb-4 text-accent">Follow Us</h4>
            <div className="flex gap-4">
              {[
                { icon: Facebook, label: "Facebook", url: "#" },
                { icon: Instagram, label: "Instagram", url: "#" },
                { icon: Twitter, label: "Twitter", url: "#" },
              ].map(({ icon: Icon, label, url }) => (
                <a
                  key={label}
                  href={url}
                  className="p-2 bg-white/10 hover:bg-secondary rounded-lg transition-colors"
                  aria-label={`Visit our ${label} page`}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Visitor Counter */}
        <div className="border-t border-white/20 pt-6 text-center">
          <p className="text-white/60 text-sm">
            Visitor Count: <span className="font-semibold text-accent">12,450+</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
