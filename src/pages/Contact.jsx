import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import Icon, { IconTile } from '../components/Icon'
import Button from '../components/Button'
import { Reveal, Spot } from '../components/Fx'
import { site } from '../data/site'

const field = 'w-full rounded-2xl border border-ink/10 bg-mist px-5 py-4 text-ink placeholder-ink/40 outline-none transition focus:border-hive-orange focus:bg-white focus:ring-4 focus:ring-hive-orange/15'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    const body = `Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || '-'}\n\n${d.message}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Project enquiry from ' + d.name)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const info = [
    { icon: 'mail', label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: 'phone', label: 'Phone', value: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
    { icon: 'chat', label: 'WhatsApp', value: 'Chat with us', href: `https://wa.me/${site.whatsapp}` },
    { icon: 'pin', label: 'Office', value: site.address },
  ]

  return (
    <>
      <PageHeader crumb="Contact" art="mobile" title="Let's build your _next _project." text="Tell us about your idea. We will reply with a plan, a timeline and the next steps." />

      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-24 pt-4 lg:grid-cols-[.85fr_1.15fr]">
        <div className="grid content-start gap-4">
          {info.map((c, i) => {
            const Tag = c.href ? 'a' : 'div'
            return (
              <Reveal key={c.label} delay={i * 0.08}>
                <Tag {...(c.href ? { href: c.href, target: c.href.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' } : {})} className="group block">
                  <Spot className="flex items-center gap-5 rounded-3xl p-6">
                    <IconTile name={c.icon} className="size-14" />
                    <span>
                      <span className="block text-sm text-ink/45">{c.label}</span>
                      <span className="block font-display text-lg font-semibold text-ink">{c.value}</span>
                    </span>
                  </Spot>
                </Tag>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.15}>
          <form onSubmit={submit} className="card rounded-[2rem] p-7 sm:p-10">
            <h2 className="font-display text-2xl font-semibold text-ink">Send us a message</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <input name="name" required placeholder="Your name" className={field} />
              <input name="email" type="email" required placeholder="Email address" className={field} />
            </div>
            <input name="phone" placeholder="Phone number (optional)" className={`${field} mt-4`} />
            <textarea name="message" required rows="6" placeholder="Tell us about your project" className={`${field} mt-4 resize-none`} />
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button type="submit" arrow={false}><Icon name="send" className="size-4" /> Send message</Button>
              {sent && <span className="text-sm font-medium text-hive-deep">Opening your email app with the message filled in…</span>}
            </div>
          </form>
        </Reveal>
      </section>
    </>
  )
}