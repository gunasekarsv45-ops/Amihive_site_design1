import { Link } from 'react-router-dom'
import Icon, { IconTile } from './Icon'
import { Media } from './Art'
import { SectionHead, Reveal, Spot } from './Fx'
import { services } from '../data/site'

function Big({ s }) {
  return (
    <Spot className="group flex h-full flex-col rounded-3xl">
      <div className="min-h-[220px] flex-1 overflow-hidden">
        <div className="h-full transition-transform duration-700 group-hover:scale-105"><Media item={s} /></div>
      </div>
      <div className="p-7">
        <IconTile name={s.icon} />
        <h3 className="mt-5 font-display text-2xl font-semibold text-ink">{s.title}</h3>
        <p className="mt-2 leading-relaxed text-ink/60">{s.text}</p>
      </div>
    </Spot>
  )
}

function Wide({ s }) {
  return (
    <Spot className="group flex h-full flex-col rounded-3xl sm:flex-row">
      <div className="p-7 sm:basis-[44%]">
        <IconTile name={s.icon} />
        <h3 className="mt-5 font-display text-2xl font-semibold text-ink">{s.title}</h3>
        <p className="mt-2 leading-relaxed text-ink/60">{s.text}</p>
      </div>
      <div className="min-h-[180px] overflow-hidden sm:min-h-0 sm:basis-[56%]">
        <div className="h-full transition-transform duration-700 group-hover:scale-105"><Media item={s} /></div>
      </div>
    </Spot>
  )
}

function Small({ s }) {
  return (
    <Spot className="group h-full rounded-3xl p-7">
      <IconTile name={s.icon} />
      <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-ink">{s.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/60">{s.text}</p>
      <Icon name="upright" className="absolute right-6 top-6 size-5 text-ink/20 transition group-hover:text-hive-orange" />
    </Spot>
  )
}

// 4-column bento: 1 big (2x2) + 4 small + 1 wide (2x1) + 2 small = a fully filled grid
const spans = ['md:col-span-2 lg:row-span-2', '', '', '', '', 'md:col-span-2', '', '']

export default function ServicesBento() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead eyebrow="What we do" title="Everything your business needs to _go _digital" />
        <Reveal><Link to="/services" className="group inline-flex items-center gap-2 font-semibold text-hive-blue">All services <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></Link></Reveal>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:auto-rows-[minmax(250px,auto)] lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={(i % 4) * 0.07} className={spans[i]}>
            {i === 0 ? <Big s={s} /> : i === 5 ? <Wide s={s} /> : <Small s={s} />}
          </Reveal>
        ))}
      </div>
    </section>
  )
}