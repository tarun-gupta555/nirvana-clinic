import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import ServiceIcon from './ServiceIcon'

export default function ServiceCard({ service, index = 0 }) {
  return (
    <motion.div
      data-aos="fade-up"
      data-aos-delay={index * 100}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <Link
        to={`/services/${service.slug}`}
        className="group block card-surface overflow-hidden h-full"
      >
        <div className="relative h-52 overflow-hidden">
          <img
            src={service.heroImage}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 to-transparent" />
          <span className="absolute top-4 left-4 grid place-items-center w-11 h-11 rounded-full bg-white/90 text-clay-dark shadow-soft">
            <ServiceIcon name={service.icon} />
          </span>
        </div>
        <div className="p-6">
          <h3 className="font-display text-xl font-semibold text-espresso mb-2">{service.title}</h3>
          <p className="text-sm text-espresso/60 leading-relaxed mb-4">{service.tagline}</p>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-clay-dark group-hover:gap-2.5 transition-all">
            Learn More <ArrowUpRight size={16} />
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
