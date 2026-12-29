import { Link } from 'react-router-dom'
import { Media } from './Art'
import { Words } from './Fx'
import { services } from '../data/site'

export default function ServicesBento() {
  return (
    <section className="w-full px-4 py-16 lg:px-10">
      <div className="flex items-center justify-between gap-4">
        <Words text="Everything to _go _digital" className="font-display text-[clamp(1.35rem,2.6vw,2.5rem)] font-semibold tracking-tight text-ink" />
        <Link to="/services" className="shrink-0 text-sm font-semibold text-hive-blue">All services</Link>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <Link key={s.title} to="/services" className="card group overflow-hidden rounded-3xl transition hover:-translate-y-1">
            <div className="aspect-[16/10] overflow-hidden">
              <div className="h-full transition-transform duration-700 group-hover:scale-110"><Media item={s} /></div>
            </div>
            <div className="p-5">
              <h3 className="font-display text-base font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{s.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}