import { images } from '../data/site'

const photo = {
  'AI Automation': images.cpu, 'Web Apps': images.web, 'Mobile Apps': images.mobile,
  'E-commerce': images.store, 'UI / UX Design': images.layout, 'Cloud Ready': images.server,
  'Data & APIs': images.code, Cybersecurity: images.shield, 'Data Protection': images.g7,
  'SEO Growth': images.seo, 'Digital Marketing': images.market, 'Brand Identity': images.brand,
  Analytics: images.dash, 'Ongoing Support': images.team,
}

export default function Marquee({ items, reverse = false }) {
  return (
    <div className="overflow-hidden">
      <div className={`flex w-max animate-marquee hover:[animation-play-state:paused] ${reverse ? '[animation-direction:reverse]' : ''}`}>
        {[...items, ...items].map((t, i) => (
          <span key={i} className="pr-4">
            <span className="inline-flex items-center gap-3 rounded-full border border-ink/10 bg-white py-1.5 pl-1.5 pr-5 text-sm font-semibold text-ink/80">
              <img src={photo[t.label]} alt="" className="size-11 rounded-full object-cover" />
              <span className="whitespace-nowrap">{t.label}</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}