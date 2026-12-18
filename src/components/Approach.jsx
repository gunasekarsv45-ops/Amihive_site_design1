import { Media } from './Art'
import { IconTile } from './Icon'
import { SectionHead } from './Fx'
import { approach } from '../data/site'

const tints = ['from-hive-blue/10', 'from-hive-sky/15', 'from-hive-orange/15']

// Cards stick to the top and stack over each other while you scroll
export default function Approach() {
  return (
    <section className="relative bg-mist py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="Our strategic approach" title="A simple process that _delivers" text="From the first call to long-term support, you always know what happens next." center />

        <div className="mt-16">
          {approach.map((a, i) => (
            <div key={a.title} className="sticky pb-8" style={{ top: 100 + i * 24 }}>
              <div className={`group grid overflow-hidden rounded-[2rem] border border-ink/8 bg-white bg-linear-to-br ${tints[i]} to-white shadow-[0_30px_80px_-36px_rgba(24,8,220,.4)] md:grid-cols-2`}>
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <div className="flex items-center gap-4">
                    <span className="font-display text-7xl font-bold text-outline">{String(i + 1).padStart(2, '0')}</span>
                    <IconTile name={a.icon} />
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">{a.title}</h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/65">{a.text}</p>
                </div>
                <div className="min-h-[240px] overflow-hidden md:min-h-[340px]">
                  <div className="h-full transition-transform duration-700 group-hover:scale-105"><Media item={a} /></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}