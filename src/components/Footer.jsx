import { Link } from 'react-router-dom'
import Logo from './Logo'
import Icon from './Icon'
import Button from './Button'
import { toTop } from './Fx'
import { navLinks, services, site } from '../data/site'

const head = 'mb-5 font-display text-sm font-semibold uppercase tracking-widest text-ink'
const link = 'group inline-flex items-center gap-2 text-ink/60 transition hover:text-hive-orange'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white">
      <div className="h-1 w-full bg-linear-to-r from-hive-blue via-hive-orange to-hive-amber" />
      <div className="pointer-events-none absolute -left-24 top-10 size-[380px] rounded-full bg-hive-blue/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 size-[360px] rounded-full bg-hive-orange/15 blur-[110px]" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-12 pt-16 md:grid-cols-2 lg:grid-cols-[1.35fr_.7fr_1fr_1.15fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs leading-relaxed text-ink/60">
            Custom software, AI automation, web and mobile apps for growing businesses. Built in Tamil Nadu.
          </p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-hive-blue/8 px-4 py-2.5 text-sm font-semibold text-hive-blue transition hover:bg-hive-blue hover:text-white">
            <Icon name="mail" className="size-4" /> {site.email}
          </a>
        </div>

        <div>
          <h4 className={head}>Explore</h4>
          <ul className="space-y-3">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={link}>
                  <span className="h-px w-0 bg-hive-orange transition-all duration-300 group-hover:w-3" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={head}>Services</h4>
          <ul className="space-y-3">
            {services.slice(0, 6).map((s) => (
              <li key={s.title}>
                <Link to="/services" className={link}>
                  <span className="h-px w-0 bg-hive-orange transition-all duration-300 group-hover:w-3" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={head}>Contact</h4>
          <div className="rounded-3xl bg-mist p-6 ring-1 ring-ink/5">
            <ul className="space-y-4 text-sm text-ink/70">
              <li className="flex gap-3"><Icon name="pin" className="mt-0.5 size-5 shrink-0 text-hive-orange" />{site.address}</li>
              <li className="flex gap-3"><Icon name="phone" className="mt-0.5 size-5 shrink-0 text-hive-orange" /><a href={`tel:${site.phone.replace(/\s/g, '')}`} className="font-semibold hover:text-hive-blue">{site.phone}</a></li>
            </ul>
            <Button href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="mt-5 w-full py-3!" arrow={false}>
              <Icon name="chat" className="size-4" /> Chat on WhatsApp
            </Button>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-center justify-between gap-4 border-t border-ink/10 py-6 text-sm text-ink/50 sm:flex-row">
          <p>{site.copyright}</p>
          <button onClick={() => toTop()} className="group inline-flex items-center gap-2 font-semibold text-ink/70 transition hover:text-hive-orange">
            Back to top
            <span className="grid size-9 place-items-center rounded-full bg-mist-2 text-hive-blue transition group-hover:-translate-y-1 group-hover:bg-hive-orange group-hover:text-white">
              <Icon name="arrowup" className="size-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}