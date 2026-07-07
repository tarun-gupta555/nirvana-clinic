import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sparkles } from 'lucide-react'
import { CLINIC } from '../data/clinicConfig'
import { services } from '../data/services'

const navLinks = [
  { label: 'Home', to: '/', hash: '' },
  { label: "We're Hiring", to: '/hiring', hash: '' },
  { label: 'Services', to: '/', hash: '#services' },
  { label: 'About', to: '/', hash: '#about' },
  { label: 'Contact', to: '/', hash: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (link) => {
    setOpen(false)
    if (link.hash) {
      if (window.location.pathname !== '/') {
        navigate('/')
        setTimeout(() => {
          document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' })
        }, 300)
      } else {
        document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      navigate(link.to)
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 bg-ivory/85 backdrop-blur-xl shadow-soft' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="grid place-items-center w-10 h-10 rounded-full bg-gradient-to-br from-clay to-gold text-white shadow-soft group-hover:rotate-12 transition-transform duration-300">
            <Sparkles size={18} />
          </span>
          <div className="leading-tight">
            <p className="font-display text-lg md:text-xl font-semibold text-espresso">Dr Pratik's Nirvana</p>
            <p className="text-[10px] md:text-xs tracking-[0.2em] uppercase text-clay-dark">Skin &amp; Hair Clinic</p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link)}
              className="text-sm font-semibold text-espresso/80 hover:text-clay-dark transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-[2px] bg-clay transition-all duration-300" />
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={`tel:${CLINIC.phoneRaw}`} className="text-sm font-semibold text-espresso/80 hover:text-clay-dark transition-colors">
            {CLINIC.phoneDisplay}
          </a>
          <Link to="/booking" className="btn-gold !px-5 !py-2.5 text-sm">
            Book Now
          </Link>
        </div>

        <button className="lg:hidden text-espresso" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu size={26} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-espresso/40 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute right-0 top-0 h-full w-[78%] max-w-xs bg-ivory p-6 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="self-end text-espresso mb-8" onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={26} />
              </button>
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link)}
                    className="text-left text-lg font-display font-semibold text-espresso"
                  >
                    {link.label}
                  </button>
                ))}
                {services.slice(0, 4).map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    onClick={() => setOpen(false)}
                    className="text-left text-sm font-semibold text-espresso/70 pl-1"
                  >
                    · {s.title}
                  </Link>
                ))}
              </div>
              <Link to="/booking" onClick={() => setOpen(false)} className="btn-gold mt-8 w-full">
                Book Now
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
