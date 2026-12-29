import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { Media } from '../components/Art'
import CtaBand from '../components/CtaBand'
import { services } from '../data/site'

export default function Services() {
  return (
    <>
      <PageHeader crumb="Services" art="cpu" title="Services to _grow _online." text="One team for your software, design and marketing." />
      <section className="grid w-full gap-5 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        {services.map((s) => (
          <div key={s.title} className="card group flex flex-col overflow-hidden rounded-3xl">
            <div className="aspect-[16/10] overflow-hidden">
              <div className="h-full transition-transform duration-700 group-hover:scale-110"><Media item={s} /></div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">{s.text}</p>
              <Link to="/contact" className="mt-4 text-sm font-semibold text-hive-blue">Get a quote</Link>
            </div>
          </div>
        ))}
      </section>
      <CtaBand />
    </>
  )
}