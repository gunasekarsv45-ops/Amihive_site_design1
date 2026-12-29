import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import PageHeader from '../components/PageHeader'
import { Media } from '../components/Art'
import { services, site } from '../data/site'

const field = 'w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-white placeholder-white/50 outline-none transition focus:scale-[1.01] focus:border-hive-amber focus:bg-white/15'
const steps = ['Pick a service', 'Your details', 'Your project']

export default function Contact() {
  const [step, setStep] = useState(0)
  const [sent, setSent] = useState(false)
  const [d, setD] = useState({ service: services[0].title, name: '', email: '', phone: '', message: '' })
  const bind = (key) => ({ value: d[key], onChange: (e) => setD({ ...d, [key]: e.target.value }), className: field })

  const next = (e) => {
    e.preventDefault()
    if (step < 2) return setStep(step + 1)
    const body = `Service: ${d.service}\nName: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || '-'}\n\n${d.message}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Project enquiry from ' + d.name)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <PageHeader crumb="Contact" art="team" title="Let's _talk." text={`${site.email}, ${site.phone}. ${site.address}.`} />
      <section className="w-full px-4 py-12 lg:px-10">
        <form onSubmit={next} className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-ink via-[#141066] to-hive-blue p-6 sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-24 size-96 animate-drift rounded-full bg-hive-orange/40 blur-[100px]" />
          <div className="relative">
            <div className="grid grid-cols-3 gap-3">
              {steps.map((s, i) => (
                <div key={s}>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/15">
                    <motion.div className="h-full bg-hive-orange" animate={{ width: i <= step ? '100%' : '0%' }} transition={{ duration: 0.6 }} />
                  </div>
                  <p className={`mt-2 text-xs font-semibold ${i <= step ? 'text-white' : 'text-white/40'}`}>{s}</p>
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -60, opacity: 0 }} transition={{ duration: 0.35 }} className="mt-8 min-h-[260px]">
                {step === 0 && (
                  <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {services.map((s) => (
                      <motion.button type="button" key={s.title} whileHover={{ y: -4 }} whileTap={{ scale: 0.96 }} onClick={() => setD({ ...d, service: s.title })} className={`overflow-hidden rounded-2xl border-2 text-left ${d.service === s.title ? 'border-hive-orange' : 'border-white/15'}`}>
                        <div className="h-24"><Media item={s} /></div>
                        <span className="block p-3 text-sm font-semibold text-white">{s.title}</span>
                      </motion.button>
                    ))}
                  </div>
                )}
                {step === 1 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input required placeholder="Your name" {...bind('name')} />
                    <input required type="email" placeholder="Email address" {...bind('email')} />
                    <input placeholder="Phone number (optional)" {...bind('phone')} />
                  </div>
                )}
                {step === 2 && <textarea required rows="7" placeholder="Tell us about your project" {...bind('message')} />}
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-between">
              <button type="button" onClick={() => setStep(step - 1)} className={`font-semibold text-white/70 ${step ? '' : 'invisible'}`}>Back</button>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="rounded-full bg-hive-orange px-8 py-3.5 font-semibold text-white">
                {step < 2 ? 'Continue' : 'Send message'}
              </motion.button>
            </div>
            {sent && <p className="mt-4 text-sm text-hive-amber">Opening your email app with the message filled in…</p>}
          </div>
        </form>
      </section>
    </>
  )
}