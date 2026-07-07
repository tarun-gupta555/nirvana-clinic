import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Briefcase, GraduationCap, ListChecks, Sparkles } from 'lucide-react'

const qualifications = ['GNM / B.Sc Nursing / ANM certified', "12th pass with relevant diploma also considered"]
const experience = ['Freshers welcome', '0–3 years experience in a clinic / hospital preferred']
const skills = [
  'Good communication & patient handling',
  'Basic knowledge of clinical procedures & hygiene protocols',
  'Punctual, disciplined and a team player',
  'Comfortable assisting during minor procedures',
]

export default function Hiring() {
  const navigate = useNavigate()

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-espresso/60 hover:text-clay-dark mb-8 transition-colors"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div data-aos="fade-up" className="mb-10">
          <p className="section-eyebrow">Now Hiring</p>
          <h1 className="text-3xl md:text-5xl font-semibold text-espresso mb-3">Nursing Staff (Male / Female)</h1>
          <p className="text-espresso/60 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <span className="inline-flex items-center gap-1.5"><Briefcase size={15} /> Full-time</span>
            <span>·</span>
            <span>Jhansi, Uttar Pradesh</span>
            <span>·</span>
            <span>Immediate joining preferred</span>
          </p>
        </div>

        <div data-aos="fade-up" className="card-surface p-7 md:p-10 mb-8">
          <p className="text-espresso/70 leading-relaxed">
            Dr Pratik's Nirvana Skin &amp; Hair Clinic is looking for compassionate, dependable
            nursing staff to join our growing clinical team. You'll work directly alongside
            Dr Pratik and our aesthetic team, assisting with patient care, treatment preparation
            and day-to-day clinic operations — in a clean, calm, patient-first environment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div data-aos="fade-up" data-aos-delay="0" className="card-surface p-6">
            <span className="grid place-items-center w-11 h-11 rounded-xl bg-clay/10 text-clay-dark mb-4"><GraduationCap size={20} /></span>
            <h3 className="font-display font-semibold text-espresso mb-3">Qualification</h3>
            <ul className="space-y-2">
              {qualifications.map((q) => (
                <li key={q} className="text-sm text-espresso/60 flex gap-2"><span className="text-clay-dark">•</span>{q}</li>
              ))}
            </ul>
          </div>
          <div data-aos="fade-up" data-aos-delay="100" className="card-surface p-6">
            <span className="grid place-items-center w-11 h-11 rounded-xl bg-clay/10 text-clay-dark mb-4"><Briefcase size={20} /></span>
            <h3 className="font-display font-semibold text-espresso mb-3">Experience</h3>
            <ul className="space-y-2">
              {experience.map((q) => (
                <li key={q} className="text-sm text-espresso/60 flex gap-2"><span className="text-clay-dark">•</span>{q}</li>
              ))}
            </ul>
          </div>
          <div data-aos="fade-up" data-aos-delay="200" className="card-surface p-6">
            <span className="grid place-items-center w-11 h-11 rounded-xl bg-clay/10 text-clay-dark mb-4"><ListChecks size={20} /></span>
            <h3 className="font-display font-semibold text-espresso mb-3">Skills</h3>
            <ul className="space-y-2">
              {skills.map((q) => (
                <li key={q} className="text-sm text-espresso/60 flex gap-2"><span className="text-clay-dark">•</span>{q}</li>
              ))}
            </ul>
          </div>
        </div>

        <div data-aos="fade-up" className="glass rounded-3xl p-8 md:p-10 text-center">
          <span className="grid place-items-center w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-clay to-gold text-white mb-5">
            <Sparkles size={24} />
          </span>
          <h3 className="font-display text-2xl font-semibold text-espresso mb-2">Ready to Join Us?</h3>
          <p className="text-espresso/60 mb-7 max-w-md mx-auto">
            Fill out a short application and we'll get back to you within 2 working days.
          </p>
          <Link to="/apply" className="btn-gold">Apply Now</Link>
        </div>
      </div>
    </div>
  )
}
