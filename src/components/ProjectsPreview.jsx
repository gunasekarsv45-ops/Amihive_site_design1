import { Link } from 'react-router-dom'
import Icon from './Icon'
import { Media } from './Art'
import { SectionHead, Reveal, Tilt } from './Fx'
import { projects } from '../data/site'

export default function ProjectsPreview() {
  return (
    <section className="relative bg-mist py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Case studies" title="Work we are _proud of" />
          <Reveal><Link to="/projects" className="group inline-flex items-center gap-2 font-semibold text-hive-blue">All projects <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></Link></Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <Tilt className="h-full">
                <Link to="/projects" className="card group block h-full overflow-hidden rounded-3xl transition-shadow hover:shadow-[0_30px_60px_-24px_rgba(243,111,10,.45)]">
                  <div className="aspect-[400/260] overflow-hidden">
                    <div className="h-full transition-transform duration-700 group-hover:scale-110"><Media item={p} /></div>
                  </div>
                  <div className="p-7">
                    <span className="rounded-full bg-hive-orange/12 px-3 py-1 text-xs font-semibold text-hive-deep">{p.tag}</span>
                    <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-ink">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink/60">{p.text}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-hive-blue">View project <Icon name="upright" className="size-4 transition group-hover:-translate-y-1 group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}