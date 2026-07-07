import { useParams, useNavigate, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'
import { getServiceBySlug } from '../data/services'
import ServiceIcon from '../components/ServiceIcon'

export default function ServiceDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const service = getServiceBySlug(slug)

  if (!service) return <Navigate to="/" replace />

  return (
    <div>
      {/* Hero */}
      <div className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <img src={service.heroImage} alt={service.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/40 to-espresso/10" />
        <div className="absolute inset-0 flex flex-col justify-end pb-12 px-5 md:px-8">
          <div className="max-w-5xl mx-auto w-full">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ivory/80 hover:text-ivory mb-6 transition-colors"
            >
              <ArrowLeft size={16} /> Back
            </button>
            <span className="grid place-items-center w-14 h-14 rounded-2xl bg-gradient-to-br from-clay to-gold text-white mb-4">
              <ServiceIcon name={service.icon} size={24} />
            </span>
            <h1 className="text-3xl md:text-5xl font-semibold text-ivory">{service.title}</h1>
            <p className="text-ivory/70 mt-2 text-lg">{service.tagline}</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 md:px-8 py-16 md:py-20">
        {/* Description */}
        <div data-aos="fade-up" className="mb-16">
          <p className="section-eyebrow">Overview</p>
          <p className="text-espresso/70 leading-relaxed text-lg">{service.fullDescription}</p>
        </div>

        {/* Benefits + Process */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div data-aos="fade-right">
            <h2 className="font-display text-2xl font-semibold text-espresso mb-6">Benefits</h2>
            <ul className="space-y-4">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="grid place-items-center w-6 h-6 rounded-full bg-clay/15 text-clay-dark shrink-0 mt-0.5">
                    <Check size={14} />
                  </span>
                  <span className="text-espresso/70">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-aos="fade-left">
            <h2 className="font-display text-2xl font-semibold text-espresso mb-6">Our Process</h2>
            <ol className="space-y-6">
              {service.process.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="grid place-items-center w-9 h-9 rounded-full bg-espresso text-ivory font-display font-semibold text-sm shrink-0">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-espresso">{step.title}</p>
                    <p className="text-sm text-espresso/60 mt-0.5">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Before / After */}
        <div data-aos="fade-up" className="mb-16">
          <h2 className="font-display text-2xl font-semibold text-espresso mb-6">Before &amp; After</h2>
          <p className="text-sm text-espresso/50 mb-6">Placeholder images — actual patient results to be added.</p>
          <div className="grid sm:grid-cols-2 gap-6">
            {service.beforeAfter.map((pair, i) => (
              <div key={i} className="card-surface overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src={pair.before} alt="Before" className="w-full h-48 object-cover" />
                    <span className="absolute bottom-2 left-2 text-xs font-semibold bg-espresso/70 text-ivory px-2.5 py-1 rounded-full">Before</span>
                  </div>
                  <div className="relative">
                    <img src={pair.after} alt="After" className="w-full h-48 object-cover" />
                    <span className="absolute bottom-2 left-2 text-xs font-semibold bg-clay/90 text-ivory px-2.5 py-1 rounded-full">After</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div data-aos="fade-up" className="glass rounded-3xl p-8 md:p-10 text-center">
          <h3 className="font-display text-2xl font-semibold text-espresso mb-2">Ready to Begin Your {service.title}?</h3>
          <p className="text-espresso/60 mb-7 max-w-md mx-auto">
            Book a consultation with Dr Pratik and get a personalised treatment plan.
          </p>
          <Link to="/booking" state={{ service: service.slug }} className="btn-gold">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  )
}
