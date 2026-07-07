import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, MessageCircle, Send } from 'lucide-react'
import { buildWhatsAppLink, buildGmailLink } from '../data/clinicConfig'
import { services } from '../data/services'

const initialState = {
  name: '',
  phone: '',
  email: '',
  age: '',
  problem: '',
  service: '',
}

export default function BookingForm() {
  const navigate = useNavigate()
  const location = useLocation()
  const preselected = location.state?.service || ''

  const [form, setForm] = useState({ ...initialState, service: preselected })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name'
    if (!/^\+?\d{7,15}$/.test(form.phone.replace(/\s/g, ''))) next.phone = 'Enter a valid phone number'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email'
    if (!form.age || Number(form.age) <= 0 || Number(form.age) > 120) next.age = 'Enter a valid age'
    if (!form.problem.trim()) next.problem = 'Please describe your concern'
    if (!form.service) next.service = 'Please select a service'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const serviceTitle = services.find((s) => s.slug === form.service)?.title || form.service

  const buildMessage = () =>
    `New Appointment Booking\n\n` +
    `Name: ${form.name}\n` +
    `Phone: ${form.phone}\n` +
    `Email: ${form.email}\n` +
    `Age: ${form.age}\n` +
    `Service: ${serviceTitle}\n` +
    `Problem Description: ${form.problem}`

  const handleWhatsApp = () => {
    if (!validate()) return
    setSent(true)
    window.open(buildWhatsAppLink(buildMessage()), '_blank')
  }

  const handleGmail = () => {
    if (!validate()) return
    setSent(true)
    window.open(
      buildGmailLink({ subject: `Appointment Request — ${form.name} (${serviceTitle})`, body: buildMessage() }),
      '_blank'
    )
  }

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-2xl mx-auto px-5 md:px-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-espresso/60 hover:text-clay-dark mb-8 transition-colors"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div data-aos="fade-up" className="mb-8 text-center">
          <p className="section-eyebrow">Book an Appointment</p>
          <h1 className="text-3xl md:text-4xl font-semibold text-espresso">Let's Get You Booked In</h1>
          <p className="text-espresso/60 mt-3">Tell us a little about your concern and we'll confirm your slot.</p>
        </div>

        <form data-aos="fade-up" className="card-surface p-7 md:p-10 space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-semibold text-espresso/70 mb-1.5">Full Name</label>
            <input value={form.name} onChange={update('name')} className="input-field" placeholder="Your full name" />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-espresso/70 mb-1.5">Phone Number</label>
              <input value={form.phone} onChange={update('phone')} className="input-field" placeholder="+91 98765 43210" />
              {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-espresso/70 mb-1.5">Email</label>
              <input value={form.email} onChange={update('email')} className="input-field" placeholder="you@email.com" />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-espresso/70 mb-1.5">Age</label>
              <input type="number" value={form.age} onChange={update('age')} className="input-field" placeholder="e.g. 28" />
              {errors.age && <p className="text-xs text-red-500 mt-1">{errors.age}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-espresso/70 mb-1.5">Select Service</label>
              <select value={form.service} onChange={update('service')} className="input-field">
                <option value="">Choose a service</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.title}</option>
                ))}
              </select>
              {errors.service && <p className="text-xs text-red-500 mt-1">{errors.service}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-espresso/70 mb-1.5">Problem Description</label>
            <textarea value={form.problem} onChange={update('problem')} rows={4} className="input-field resize-none" placeholder="Briefly describe your concern" />
            {errors.problem && <p className="text-xs text-red-500 mt-1">{errors.problem}</p>}
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <button type="button" onClick={handleWhatsApp} className="btn-primary !bg-[#25D366] w-full">
              <MessageCircle size={18} /> Send via WhatsApp
            </button>
            <button type="button" onClick={handleGmail} className="btn-outline w-full">
              <Mail size={18} /> Send via Gmail
            </button>
          </div>

          {sent && (
            <p className="text-center text-sm text-clay-dark font-semibold flex items-center justify-center gap-2 pt-1">
              <Send size={14} /> Booking request ready — complete sending in the opened window.
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
