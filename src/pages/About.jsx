import PageHeader from '../components/PageHeader'
import Art from '../components/Art'
import Why from '../components/Why'
import Approach from '../components/Approach'
import CtaBand from '../components/CtaBand'
import { Counter, Reveal, Words } from '../components/Fx'
import { services, site } from '../data/site'

export default function About() {
  const stats = [
    { n: <Counter to={services.length} />, l: 'Core services' },
    { n: <Counter to={3} />, l: 'Step process' },
    { n: site.founded, l: 'Year founded' },
  ]

  return (
    <>
      <PageHeader crumb="About" art="team" title="We build _digital _products." text="Modern, reliable and secure software for growing businesses." />

      <section className="grid grid-cols-3 gap-3 bg-white px-4 py-8 text-center lg:px-10">
        {stats.map((s) => (
          <div key={s.l} className="card rounded-2xl p-5">
            <p className="font-display text-4xl font-semibold text-grad">{s.n}</p>
            <p className="mt-1 text-sm font-semibold text-ink">{s.l}</p>
          </div>
        ))}
      </section>

      <section className="grid items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:px-10">
        <div>
          <Words text="Local roots, _global _standard." className="font-display text-[clamp(1.6rem,2.4vw,2.5rem)] font-semibold tracking-tight text-ink" />
          <Reveal>
            <p className="mt-4 leading-relaxed text-ink/65">
              {site.fullName} is based in {site.address.replace(', India', '')}. Since {site.founded} we have helped businesses launch websites, apps and automation.
            </p>
            <p className="mt-4 leading-relaxed text-ink/65">
              We care about clean engineering, honest communication and on-time delivery.
            </p>
          </Reveal>
        </div>
        <div className="aspect-[16/9] overflow-hidden rounded-3xl">
          <Art kind="code" />
        </div>
      </section>

      <Why />
      <Approach />
      <CtaBand />
    </>
  )
}