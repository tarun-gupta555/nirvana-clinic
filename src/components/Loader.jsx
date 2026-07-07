import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] grid place-items-center bg-ivory"
    >
      <div className="flex flex-col items-center gap-4">
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
          className="relative grid place-items-center w-16 h-16 rounded-full bg-gradient-to-br from-clay to-gold text-white shadow-glow"
        >
          <Sparkles size={26} />
        </motion.span>
        <motion.p
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1 }}
          className="font-display text-espresso/70 tracking-[0.3em] uppercase text-xs"
        >
          Nirvana Skin &amp; Hair Clinic
        </motion.p>
      </div>
    </motion.div>
  )
}
