import { images } from '../data/site'

const items = [
  ['AI Automation', images.cpu],
  ['Web Apps', images.web],
  ['Mobile Apps', images.mobile],
  ['E-commerce', images.store],
  ['UI / UX Design', images.layout],
  ['Cybersecurity', images.shield],
  ['Digital Marketing', images.market],
  ['SEO Growth', images.seo],
]

export default function Marquee() {
  return (
    <div className="overflow-hidden">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...items, ...items].map(([label, src], i) => (
          <div key={i} className="shrink-0 pr-6">
            <div className="w-56 overflow-hidden rounded-2xl border border-ink/10 bg-white">
              <img src={src} alt="" className="h-32 w-full object-cover" />
              <p className="py-3 text-center text-sm font-semibold text-ink">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}