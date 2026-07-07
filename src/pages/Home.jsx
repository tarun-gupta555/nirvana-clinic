import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Briefcase, Clock, GraduationCap, HeartHandshake, TrendingUp, Users, MapPin, Phone, Mail,
} from 'lucide-react'
import HeroSlider from '../components/HeroSlider'
import ServiceCard from '../components/ServiceCard'
import StatCounter from '../components/StatCounter'
import WaveDivider from '../components/WaveDivider'
import { services } from '../data/services'
import { CLINIC } from '../data/clinicConfig'

const whyJoinUs = [
  { icon: TrendingUp, title: 'Career Growth', desc: 'Structured learning paths and real opportunities to grow within the clinic.' },
  { icon: HeartHandshake, title: 'Supportive Team', desc: 'Work alongside a caring, collaborative team led by Dr Pratik himself.' },
  { icon: Clock, title: 'Work-Life Balance', desc: 'Fair, predictable schedules that respect your time outside work.' },
  { icon: GraduationCap, title: 'Skill Development', desc: 'Hands-on training in modern dermatological & aesthetic procedures.' },
]

// Restore scroll position on Home when returning via the back button;
// continuously persist current scroll position while browsing Home.
function useScrollRestoration() {
  useEffect(() => {
    const saved = sessionStorage.getItem('homeScrollY')
    if (saved) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: parseInt(saved, 10), behavior: 'auto' })
      })
    }
    const onScroll = () => sessionStorage.setItem('homeScrollY', String(window.scrollY))
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
}

export default function Home() {
  useScrollRestoration()

  return (
    <div>
      <HeroSlider />

      {/* HIRING — top priority section */}
      <section className="relative py-20 md:py-28 bg-espresso text-ivory overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-clay/20 blur-3xl animate-breathe" />
        <div className="max-w-6xl mx-auto px-5 md:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <p className="section-eyebrow !text-gold">Join Our Team</p>
              <h2 className="text-3xl md:text-4xl font-semibold mb-5">We're Actively Hiring</h2>
              <p className="text-ivory/70 leading-relaxed mb-8">
                Nirvana Skin &amp; Hair Clinic is expanding, and we're looking for dedicated
                professionals to grow with us in a warm, patient-first environment.
              </p>

              <div className="glass-dark rounded-3xl p-6 md:p-8 mb-8">
                <div className="flex items-start gap-4">
                  <span className="grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br from-clay to-gold shrink-0">
                    <Briefcase size={22} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold">Nursing Staff (Male / Female)</h3>
                    <p className="text-ivory/60 text-sm mt-1">Full-time · Jhansi, Uttar Pradesh</p>
                    <p className="text-ivory/70 text-sm mt-3 leading-relaxed">
                      Assist in clinical procedures, patient care and day-to-day clinic operations.
                      Prior experience in a dermatology / cosmetology clinic is a plus but not mandatory.
                    </p>
                  </div>
                </div>
              </div>

              <Link to="/hiring" className="btn-gold">
                Apply Now
              </Link>
            </div>

            <div data-aos="fade-left" className="relative">
              <div className="rounded-[2rem] overflow-hidden shadow-glow">
                <img
                  src="https://picsum.photos/seed/nirvana-team/900/900"
                  alt="Clinic team"
                  className="w-full h-full object-cover aspect-square"
                />
              </div>
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -bottom-6 -left-6 glass rounded-2xl px-5 py-4 flex items-center gap-3 text-espresso"
              >
                <Users size={22} className="text-clay-dark" />
                <div>
                  <p className="font-display font-semibold leading-none">20+</p>
                  <p className="text-xs text-espresso/60">Team Members</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 md:py-28 max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14" data-aos="fade-up">
          <p className="section-eyebrow">What We Offer</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-espresso">Our Signature Treatments</h2>
          <p className="mt-4 text-espresso/60">
            Dermatologist-led care across skin, hair, laser and cosmetic treatments — tailored to you.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </section>

      <div className="text-sand"><WaveDivider /></div>

      {/* WHY JOIN US */}
      <section className="py-20 md:py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14" data-aos="fade-up">
            <p className="section-eyebrow">Why Join Us</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-espresso">A Team Worth Growing With</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyJoinUs.map((item, i) => (
              <motion.div
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                whileHover={{ y: -8, scale: 1.02 }}
                className="card-surface p-7 text-center"
              >
                <span className="grid place-items-center w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-clay/15 to-gold/15 text-clay-dark mb-5">
                  <item.icon size={26} />
                </span>
                <h3 className="font-display font-semibold text-lg text-espresso mb-2">{item.title}</h3>
                <p className="text-sm text-espresso/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 md:py-28 max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div data-aos="fade-right" className="relative">
            <div className="rounded-[2rem] overflow-hidden shadow-soft">
              <img
                src="https://picsum.photos/seed/nirvana-clinic-interior/900/1000"
                alt="Clinic interior"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-gold/20 blur-2xl animate-breathe" />
          </div>
          <div data-aos="fade-left">
            <p className="section-eyebrow">About The Clinic</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-espresso mb-5">
              A Calm Space For Your Skin &amp; Hair To Heal
            </h2>
            <p className="text-espresso/60 leading-relaxed mb-8">
              Dr Pratik's Nirvana Skin &amp; Hair Clinic brings together advanced dermatological
              science and a genuinely warm, patient-first approach. Every treatment plan is
              personalised — because no two people, and no two skins, are the same.
            </p>
            <div className="grid grid-cols-3 gap-6 mb-8">
              <StatCounter value={10} label="Years of Care" />
              <StatCounter value={5000} label="Happy Patients" />
              <StatCounter value={20} label="Team Experts" />
            </div>
            <Link to="/booking" className="btn-primary">
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* LOCATION + CONTACT */}
      <section className="py-20 md:py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-10 items-stretch">
          <div data-aos="fade-right" className="rounded-3xl overflow-hidden shadow-soft min-h-[320px]">
            <iframe
              title="Clinic location"
              src={CLINIC.mapEmbedUrl}
              className="w-full h-full min-h-[320px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div data-aos="fade-left" className="card-surface p-8 md:p-10 flex flex-col justify-center">
            <p className="section-eyebrow">Visit Us</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-espresso mb-6">Find Us in Jhansi</h2>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-clay/10 text-clay-dark shrink-0"><MapPin size={20} /></span>
                <span className="text-espresso/70 text-sm leading-relaxed">{CLINIC.address}</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-clay/10 text-clay-dark shrink-0"><Phone size={20} /></span>
                <a href={`tel:${CLINIC.phoneRaw}`} className="text-espresso/70 text-sm hover:text-clay-dark">{CLINIC.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-clay/10 text-clay-dark shrink-0"><Mail size={20} /></span>
                <a href={`mailto:${CLINIC.email}`} className="text-espresso/70 text-sm hover:text-clay-dark">{CLINIC.email}</a>
              </li>
            </ul>
            <Link to="/booking" className="btn-primary mt-8 self-start">Book an Appointment</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
