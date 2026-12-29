import { Media } from './Art'
import { Reveal, Words } from './Fx'
import { approach } from '../data/site'

export default function Approach() {
  return (
    <section className="w-full bg-mist px-4 py-10 lg:px-10">
      <Words text="Our _strategic _approach" className="font-display text-[clamp(1.6rem,2.4vw,2.5rem)] font-semibold tracking-tight text-ink" />
      <p className="mt-2 text-ink/65">A simple process from the first call to long-term support.</p>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {approach.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.1} className="h-full">
            <div className="card group h-full overflow-hidden rounded-3xl">
              <div className="aspect-[16/9] overflow-hidden">
                <div className="h-full transition-transform duration-700 group-hover:scale-105"><Media item={a} /></div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-ink">{i + 1}. {a.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/65">{a.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}