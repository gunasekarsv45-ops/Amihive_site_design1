import { Link } from 'react-router-dom'
import { LogoMark } from './Logo'
import { site } from '../data/site'

const quick = [['Home', '/'], ['About Us', '/about'], ['Services', '/services'], ['Our Innovations', '/projects'], ['Contact', '/contact']]
const offer = ['Web Development', 'Mobile App Development', 'AI & Automation', 'UI / UX Design', 'Cloud Solutions']
const social = [
  ['Facebook', '#', 'M14 8h3V4h-3c-3 0-4 2-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8Z'],
  ['Instagram', '#', 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z'],
  ['X', '#', 'M3 3h5l4.5 6L18 3h3l-7 8 7 10h-5l-4.7-6.500L6 21H3l7-8.500Z'],
  ['LinkedIn', '#', 'M4 9h4v12H4ZM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm4 6h4v2c1-3 7-3 7 2v8h-4v-7c0-3-3-2-3 0v7h-4Z'],
]
const head = 'mb-4 font-display font-semibold text-white'

export default function Footer() {
  return (
    <footer className="w-full border-t-2 border-hive-orange bg-[#0b0c12] px-4 py-12 text-white/60 lg:px-10">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="size-12" />
            <div>
              <p className="font-display text-2xl font-bold text-white">AmiHive</p>
              <p className="text-sm">Software Solutions</p>
            </div>
          </div>
          <p className="mb-3 mt-6 font-semibold text-hive-orange">Connect with Us</p>
          <div className="flex gap-3">
            {social.map(([name, href, path]) => (
              <a key={name} href={href} aria-label={name} className="grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:-translate-y-1 hover:bg-hive-orange">
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d={path} /></svg>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className={head}>Quick Links</h4>
          <ul className="space-y-3">
            {quick.map(([label, to]) => <li key={to}><Link to={to} className="hover:text-hive-orange">{label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className={head}>Services</h4>
          <ul className="space-y-3">
            {offer.map((o) => <li key={o}><Link to="/services" className="hover:text-hive-orange">{o}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className={head}>Contact</h4>
          <ul className="space-y-3">
            <li>Email: <a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>Phone: <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>
            <li>Location: {site.address}</li>
          </ul>
        </div>
      </div>
      <p className="mt-10 border-t border-white/10 pt-6 text-center text-sm">{site.copyright}</p>
    </footer>
  )
}