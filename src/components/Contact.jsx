import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, AlertCircle, Instagram, Mail, MapPin } from 'lucide-react'

const enquiryTypes = [
  'Brand Partnership',
  'Campaign / Shoot',
  'Ambassador Deal',
  'Event Appearance',
  'Speaking Engagement',
  'Other',
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', company: '', type: '', budget: '', message: '',
  })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    setError('')
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error((await res.json()).error || 'Something went wrong.')
      setStatus('success')
      setForm({ name: '', email: '', company: '', type: '', budget: '', message: '' })
    } catch (err) {
      setStatus('error')
      setError(err.message)
    }
  }

  return (
    <section id="contact" className="bg-[#FAF8F5] py-24 sm:py-32 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16 lg:gap-24">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label">Work With Me</span>
            <h2 className="heading-display text-[clamp(36px,5vw,60px)] text-[#0D0D0D] mt-4 mb-6">
              Let's Create <em className="font-light">Something Beautiful</em>
            </h2>
            <p className="text-[#6B6B6B] text-sm leading-relaxed mb-10">
              I'm selective about the brands I work with — every partnership must feel authentic to my audience.
              If your brand aligns with my values of quality, sustainability, and real living, I'd love to hear from you.
            </p>

            <div className="space-y-5 mb-10">
              {[
                { icon: Mail, label: 'Email', value: 'hello@sophialaurent.com' },
                { icon: Instagram, label: 'Instagram', value: '@sophialaurent' },
                { icon: MapPin, label: 'Based in', value: 'New York, USA · Available Worldwide' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-[#E8D5B0] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={14} className="text-[#9E7A40]" />
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.15em] uppercase text-[#C4A265] mb-0.5">{label}</p>
                    <p className="text-sm text-[#0D0D0D] font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Response time */}
            <div className="border border-[#E8D5B0] bg-white p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-medium text-[#0D0D0D]">Currently accepting enquiries</span>
              </div>
              <p className="text-xs text-[#6B6B6B]">Response within 24–48 hours. High-quality partnerships only.</p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {status === 'success' ? (
              <div className="bg-white border border-[#E8D5B0] p-12 text-center">
                <CheckCircle size={48} className="text-[#C4A265] mx-auto mb-5" />
                <h3 className="heading-display text-3xl text-[#0D0D0D] mb-3">Thank You!</h3>
                <p className="text-[#6B6B6B] text-sm leading-relaxed mb-6">
                  Your enquiry has been received. I'll review it and get back to you within 24–48 hours.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="btn-gold py-3 px-8 text-[11px]"
                >
                  <span>Send Another Enquiry</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white border border-[#E8E8E4] p-8 sm:p-10 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {/* Name */}
                  <div className="field-wrapper">
                    <input
                      type="text" name="name" value={form.name}
                      onChange={handleChange} placeholder=" " required
                    />
                    <label>Full Name *</label>
                  </div>

                  {/* Email */}
                  <div className="field-wrapper">
                    <input
                      type="email" name="email" value={form.email}
                      onChange={handleChange} placeholder=" " required
                    />
                    <label>Email Address *</label>
                  </div>

                  {/* Company */}
                  <div className="field-wrapper">
                    <input
                      type="text" name="company" value={form.company}
                      onChange={handleChange} placeholder=" "
                    />
                    <label>Brand / Company</label>
                  </div>

                  {/* Budget */}
                  <div className="field-wrapper">
                    <input
                      type="text" name="budget" value={form.budget}
                      onChange={handleChange} placeholder=" "
                    />
                    <label>Estimated Budget (USD)</label>
                  </div>
                </div>

                {/* Enquiry type */}
                <div className="field-wrapper">
                  <select name="type" value={form.type} onChange={handleChange} required>
                    <option value="" disabled>Select enquiry type *</option>
                    {enquiryTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                {/* Message */}
                <div className="field-wrapper">
                  <textarea
                    name="message" value={form.message}
                    onChange={handleChange} placeholder=" " required rows={4}
                    style={{ resize: 'none' }}
                  />
                  <label>Tell me about your project *</label>
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-500 text-sm">
                    <AlertCircle size={14} />
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full btn-dark py-4 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending…</>
                  ) : (
                    <><Send size={15} /><span>Send Enquiry</span></>
                  )}
                </button>

                <p className="text-center text-[11px] text-[#6B6B6B] tracking-wide">
                  Your information is kept private and never shared.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
