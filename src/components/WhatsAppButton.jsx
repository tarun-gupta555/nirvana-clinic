import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { CLINIC, buildWhatsAppLink } from '../data/clinicConfig'

export default function WhatsAppButton() {
  const link = buildWhatsAppLink(
    `Hi ${CLINIC.shortName}, I'd like to know more about your treatments.`
  )

  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-soft"
      aria-label="Chat on WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40" />
      <MessageCircle size={26} className="relative" />
    </motion.a>
  )
}
