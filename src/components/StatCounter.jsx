import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function StatCounter({ value, suffix = '+', label, duration = 1.8 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - startTime) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * value))
      if (progress < 1) requestAnimationFrame(tick)
      else setCount(value)
    }
    requestAnimationFrame(tick)
  }, [isInView, value, duration])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="relative text-center"
    >
      <div className="relative inline-block">
        <span className="absolute inset-0 rounded-full bg-clay/25 blur-2xl animate-breathe" />
        <p className="relative font-display text-4xl md:text-5xl font-semibold text-espresso">
          {count}
          <span className="text-clay-dark">{suffix}</span>
        </p>
      </div>
      <p className="mt-2 text-sm text-espresso/60 tracking-wide uppercase">{label}</p>
    </motion.div>
  )
}
