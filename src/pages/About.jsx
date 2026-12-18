import PageHeader from '../components/PageHeader'
import Art from '../components/Art'
import Why from '../components/Why'
import Approach from '../components/Approach'
import CtaBand from '../components/CtaBand'
import { Counter, Reveal, SectionHead, Spot } from '../components/Fx'
import { services, site } from '../data/site'

export default function About() {
  return (
    <>
      <PageHeader crumb="About" art="team" title="We are a team that builds _digital _products." text="AmiHive Software Solutions helps businesses grow with modern, reliable and secure software." />

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow="Our story" title="Software with a _local heart and a global standard" />
          <Reveal delay={0.1}>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/65">
              <p>
                {site.fullName} is based in {site.address.replace(', India', '')}. Since {site.founded} we have helped growing businesses launch websites, apps and automation that work from day one.
              </p>
              <p>
                We care about clean engineering, honest communication and delivering on time. Whether you need a new online store, an AI workflow or a brand refresh, we plan it with you and build it end to end.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="relative">
            <div className="aspect-[400/260] overflow-hidden rounded-3xl border-[6px] border-white shadow-[0_40px_90px_-34px_rgba(24,8,220,.5)]"><Art kind="code" /></div>
            <div className="absolute -bottom-8 -left-4 w-[48%] animate-float overflow-hidden rounded-2xl border-[5px] border-white shadow-2xl sm:-left-8">
              <div className="aspect-[400/260]"><Art kind="mobile" /></div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-mist py-20">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-3">
          {[
            { n: services.length, l: 'Core services', t: 'From AI to SEO under one roof.' },
            { n: 3, l: 'Step process', t: 'Understand, build, launch and support.' },
            { n: Number(site.founded), l: 'Year founded', t: 'Young, fast and focused.', plain: true },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 0.1}>
              <Spot className="h-full rounded-3xl p-8">
                <p className="font-display text-6xl font-semibold text-grad">{s.plain ? s.n : <Counter to={s.n} />}</p>
                <p className="mt-3 font-display text-xl font-semibold text-ink">{s.l}</p>
                <p className="mt-1 text-ink/55">{s.t}</p>
              </Spot>
            </Reveal>
          ))}
        </div>
      </section>

      <Why />
      <Approach />
      <CtaBand />
    </>
  )
}