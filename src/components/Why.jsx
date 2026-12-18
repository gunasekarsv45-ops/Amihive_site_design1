import { IconTile } from './Icon'
import { SectionHead, Reveal, Spot } from './Fx'
import { why } from '../data/site'

export default function Why() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-[.9fr_1.1fr]">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <SectionHead eyebrow="Why choose us" title="Built on _trust, speed and _quality" text="We combine modern engineering with clear communication, so your project moves forward without surprises." />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {why.map((w, i) => (
          <Reveal key={w.title} delay={i * 0.08}>
            <Spot className="group h-full rounded-3xl p-7">
              <IconTile name={w.icon} />
              <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-ink">{w.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/60">{w.text}</p>
            </Spot>
          </Reveal>
        ))}
      </div>
    </section>
  )
}