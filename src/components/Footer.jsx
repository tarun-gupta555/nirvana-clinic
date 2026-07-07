import { Link } from 'react-router-dom'
import { Instagram, Facebook, Phone, Mail, MapPin, Sparkles } from 'lucide-react'
import { CLINIC } from '../data/clinicConfig'
import { services } from '../data/services'

export default function Footer() {
  return (
    <footer id="contact" className="bg-espresso text-ivory pt-20 pb-8 mt-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="grid place-items-center w-10 h-10 rounded-full bg-gradient-to-br from-clay to-gold text-white">
              <Sparkles size={18} />
            </span>
            <p className="font-display text-lg font-semibold">Nirvana Skin &amp; Hair</p>
          </div>
          <p className="text-ivory/60 text-sm leading-relaxed">{CLINIC.tagline}. Premium, dermatologist-led care in the heart of Jhansi.</p>
          <div className="flex gap-3 mt-5">
            <a href={CLINIC.instagram} target="_blank" rel="noreferrer" className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-clay transition-colors">
              <Instagram size={16} />
            </a>
            <a href={CLINIC.facebook} target="_blank" rel="noreferrer" className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-clay transition-colors">
              <Facebook size={16} />
            </a>
          </div>
        </div>

        <div>
          <p className="font-display text-base font-semibold mb-4">Services</p>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="text-sm text-ivory/60 hover:text-clay-light transition-colors">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-base font-semibold mb-4">Quick Links</p>
          <ul className="space-y-3">
            <li><Link to="/" className="text-sm text-ivory/60 hover:text-clay-light transition-colors">Home</Link></li>
            <li><Link to="/hiring" className="text-sm text-ivory/60 hover:text-clay-light transition-colors">We're Hiring</Link></li>
            <li><Link to="/booking" className="text-sm text-ivory/60 hover:text-clay-light transition-colors">Book an Appointment</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-display text-base font-semibold mb-4">Get in Touch</p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-sm text-ivory/60">
              <MapPin size={16} className="mt-0.5 shrink-0 text-clay-light" /> {CLINIC.address}
            </li>
            <li className="flex items-center gap-3 text-sm text-ivory/60">
              <Phone size={16} className="shrink-0 text-clay-light" />
              <a href={`tel:${CLINIC.phoneRaw}`} className="hover:text-clay-light transition-colors">{CLINIC.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-3 text-sm text-ivory/60">
              <Mail size={16} className="shrink-0 text-clay-light" />
              <a href={`mailto:${CLINIC.email}`} className="hover:text-clay-light transition-colors">{CLINIC.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-xs text-ivory/40">© {new Date().getFullYear()} {CLINIC.name}. All rights reserved.</p>
        <p className="text-xs text-ivory/40">{CLINIC.workingHours}</p>
      </div>
    </footer>
  )
}
