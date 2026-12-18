import { SectionHead, Reveal } from './Fx'
import { testimonials } from '../data/site'

export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <SectionHead eyebrow="Testimonials" title="Words from our _clients" center />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.1}>
            <figure className="card h-full rounded-3xl p-8">
              <blockquote className="text-lg leading-relaxed text-ink/80">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 text-sm"><span className="font-semibold text-ink">{t.name}</span> <span className="text-ink/50">· {t.role}</span></figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}