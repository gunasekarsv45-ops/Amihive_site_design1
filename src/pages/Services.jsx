import PageHeader from '../components/PageHeader'
import Icon, { IconTile } from '../components/Icon'
import { Media } from '../components/Art'
import CtaBand from '../components/CtaBand'
import { Link } from 'react-router-dom'
import { Reveal, Spot } from '../components/Fx'
import { services } from '../data/site'

export default function Services() {
  return (
    <>
      <PageHeader crumb="Services" art="cpu" title="Services that help you _grow _online." text="Eight focused services, one team. Pick what you need today and add more as your business grows." />

      <section className="mx-auto max-w-6xl px-5 pb-10 pt-4">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 0.1}>
              <Spot className="group flex h-full flex-col rounded-3xl">
                <div className="aspect-[400/260] overflow-hidden">
                  <div className="h-full transition-transform duration-700 group-hover:scale-105"><Media item={s} /></div>
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <div className="flex items-center gap-4">
                    <IconTile name={s.icon} />
                    <span className="font-display text-sm font-semibold text-ink/30">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-ink">{s.title}</h3>
                  <p className="mt-3 flex-1 text-lg leading-relaxed text-ink/60">{s.text}</p>
                  <Link to="/contact" className="mt-6 inline-flex items-center gap-2 font-semibold text-hive-blue">Get a quote <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></Link>
                </div>
              </Spot>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}