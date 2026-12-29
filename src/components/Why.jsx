import { IconTile } from './Icon'
import { Reveal, Spot, Words } from './Fx'
import { why } from '../data/site'

export default function Why() {
  return (
    <section className="w-full px-4 py-10 lg:px-10">
      <Words text="Why _choose _us" className="font-display text-[clamp(1.6rem,2.4vw,2.5rem)] font-semibold tracking-tight text-ink" />
      <p className="mt-2 text-ink/65">Modern engineering and clear communication, without surprises.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {why.map((w, i) => (
          <Reveal key={w.title} delay={i * 0.08} className="h-full">
            <Spot className="group h-full rounded-3xl p-6">
              <IconTile name={w.icon} />
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{w.text}</p>
            </Spot>
          </Reveal>
        ))}
      </div>
    </section>
  )
}