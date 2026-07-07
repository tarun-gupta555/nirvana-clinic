import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  'https://picsum.photos/seed/nirvana-hero-1/1920/1080',
  'https://picsum.photos/seed/nirvana-hero-2/1920/1080',
  'https://picsum.photos/seed/nirvana-hero-3/1920/1080',
  'https://picsum.photos/seed/nirvana-hero-4/1920/1080',
]

const AUTOPLAY_MS = 5500

export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const timerRef = useRef(null)

  const goTo = useCallback((next) => {
    setDirection(next > index || (index === slides.length - 1 && next === 0) ? 1 : -1)
    setIndex(next)
  }, [index])

  const next = useCallback(() => goTo((index + 1) % slides.length), [goTo, index])
  const prev = useCallback(() => goTo((index - 1 + slides.length) % slides.length), [goTo, index])

  useEffect(() => {
    timerRef.current = setInterval(next, AUTOPLAY_MS)
    return () => clearInterval(timerRef.current)
  }, [next])

  return (
    <section className="relative w-full h-[92vh] min-h-[560px] overflow-hidden">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={slides[index]}
            alt="Nirvana Skin & Hair Clinic"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/40 to-espresso/20" />
        </motion.div>
      </AnimatePresence>

      {/* Overlay content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="section-eyebrow !text-gold"
        >
          Now Hiring
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-7xl font-display font-semibold text-ivory max-w-4xl leading-[1.1]"
        >
          We're Hiring!
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-5 text-base sm:text-lg text-ivory/80 max-w-xl"
        >
          Join Our Growing Team and Build Your Career With Us
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.8 }}
          className="mt-9 flex flex-col sm:flex-row items-center gap-4"
        >
          <Link to="/hiring" className="btn-gold">
            Apply Now
          </Link>
          <a href="#services" className="btn-outline !border-ivory !text-ivory hover:!bg-ivory hover:!text-espresso">
            Explore Services
          </a>
        </motion.div>
      </div>

      {/* Manual arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="hidden sm:grid absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-11 h-11 place-items-center rounded-full glass text-espresso hover:scale-110 transition-transform"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="hidden sm:grid absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-11 h-11 place-items-center rounded-full glass text-espresso hover:scale-110 transition-transform"
      >
        <ChevronRight size={22} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex gap-2.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index ? 'w-8 bg-gold' : 'w-2 bg-ivory/50 hover:bg-ivory/80'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
