import Art from './Art'
import Hexes from './Hexes'
import { Words } from './Fx'

export default function PageHeader({ title, text, art = 'dash', crumb }) {
  return (
    <section className="relative isolate w-full overflow-hidden bg-linear-to-b from-white to-mist pb-8 pt-24">
      <div className="grid-bg absolute inset-0 -z-10" />
      <Hexes />

      <div className="grid w-full items-center gap-8 px-4 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="text-sm font-semibold text-hive-blue">{crumb}</p>
          <Words as="h1" text={title} className="mt-3 font-display text-[clamp(1.75rem,2.8vw,3rem)] font-semibold leading-tight tracking-tight text-ink" />
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/65">{text}</p>
        </div>
        <div className="h-56 overflow-hidden rounded-3xl border-4 border-white shadow-[0_30px_70px_-34px_rgba(24,8,220,.5)] lg:h-72">
          <Art kind={art} priority />
        </div>
      </div>
    </section>
  )
}