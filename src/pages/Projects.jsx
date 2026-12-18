import PageHeader from '../components/PageHeader'
import Icon from '../components/Icon'
import { Media } from '../components/Art'
import CtaBand from '../components/CtaBand'
import { Reveal, SectionHead, Tilt } from '../components/Fx'
import { gallery, projects } from '../data/site'

// 3-column bento, 12 cells, no gaps: 2x2 + 1 + 1 + 2x1 + 1 + 1 + 2x1
const spans = ['md:col-span-2 md:row-span-2', '', '', 'md:col-span-2', '', '', 'md:col-span-2']

export default function Projects() {
  return (
    <>
      <PageHeader crumb="Projects" art="dash" title="Projects that show what we _can _build." text="A selection of platforms, dashboards and apps designed and developed by the AmiHive team." />

      <section className="mx-auto max-w-6xl space-y-20 px-5 py-10">
        {projects.map((p, i) => (
          <div key={p.title} className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal className={i % 2 ? 'lg:order-2' : ''}>
              <Tilt>
                <div className="aspect-[400/260] overflow-hidden rounded-3xl border-[6px] border-white shadow-[0_40px_90px_-36px_rgba(24,8,220,.5)]"><Media item={p} /></div>
              </Tilt>
            </Reveal>
            <Reveal delay={0.1}>
              <span className="font-display text-7xl font-bold text-outline">{String(i + 1).padStart(2, '0')}</span>
              <span className="ml-3 rounded-full bg-hive-orange/12 px-3 py-1 text-xs font-semibold text-hive-deep">{p.tag}</span>
              <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">{p.title}</h3>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/65">{p.text}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-hive-blue">Case study <Icon name="upright" className="size-4" /></span>
            </Reveal>
          </div>
        ))}
      </section>

      <section className="mt-16 bg-mist py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead eyebrow="Project gallery" title="A closer look at our _craft" center />
          <div className="mt-14 grid gap-5 md:auto-rows-[230px] md:grid-cols-3">
            {gallery.map((g, i) => (
              <Reveal key={g.title} delay={(i % 3) * 0.08} className={`${spans[i]} h-64 md:h-auto`}>
                <div className="group relative h-full overflow-hidden rounded-3xl border-4 border-white shadow-[0_24px_50px_-28px_rgba(24,8,220,.45)]">
                  <div className="h-full transition-transform duration-700 group-hover:scale-110"><Media item={g} /></div>
                  <div className="absolute inset-0 flex items-end bg-linear-to-t from-ink/80 via-transparent to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="font-display text-lg font-semibold text-white">{g.title}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}