import { Link } from 'react-router-dom'
import Art from './Art'
import Hexes from './Hexes'
import { Reveal, Tilt, Words } from './Fx'

export default function PageHeader({ title, text, art = 'dash', crumb }) {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-white to-mist pb-20 pt-36 lg:pt-44">
      <div className="pointer-events-none absolute -left-20 -top-20 -z-10 size-[480px] animate-drift rounded-full bg-hive-blue/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 -z-10 size-[400px] animate-drift rounded-full bg-hive-orange/20 blur-[120px] [animation-delay:-6s]" />
      <div className="grid-bg absolute inset-0 -z-10" />
      <Hexes />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <Reveal y={10}>
            <p className="flex items-center gap-2 text-sm font-medium text-ink/50">
              <Link to="/" className="transition hover:text-hive-blue">Home</Link>
              <span className="text-hive-orange">/</span>
              <span className="font-semibold text-ink">{crumb}</span>
            </p>
          </Reveal>
          <Words as="h1" text={title} className="mt-5 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-ink sm:text-6xl" delay={0.2} />
          <Reveal delay={0.5} y={16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/65">{text}</p>
          </Reveal>
        </div>

        <Reveal delay={0.35} y={40}>
          <Tilt max={6}>
            <div className="aspect-[400/260] overflow-hidden rounded-3xl border-[6px] border-white shadow-[0_40px_90px_-34px_rgba(24,8,220,.5)]">
              <Art kind={art} priority />
            </div>
          </Tilt>
        </Reveal>
      </div>
    </section>
  )
}