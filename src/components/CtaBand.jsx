import Button from './Button'
import { Words } from './Fx'
import { site } from '../data/site'

export default function CtaBand() {
  return (
    <section className="w-full px-4 py-10 lg:px-10">
      <div className="relative isolate flex w-full flex-col gap-8 overflow-hidden rounded-3xl bg-linear-to-br from-hive-blue to-[#4a3dff] p-8 text-white lg:flex-row lg:items-center lg:justify-between lg:p-12">
        <div className="pointer-events-none absolute -right-20 -top-24 -z-10 size-[420px] animate-drift rounded-full bg-hive-orange/60 blur-[100px]" />
        <div>
          <p className="text-sm font-semibold text-hive-amber">Ready when you are</p>
          <Words text="Let's build your _next _project." className="mt-2 font-display text-[clamp(1.5rem,2.5vw,2.5rem)] font-semibold tracking-tight" />
          <p className="mt-3 text-white/80">Tell us what you need. We will reply with a plan, timeline and next steps.</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-4">
          <Button to="/contact">Start a project</Button>
          <Button href={`mailto:${site.email}`} variant="glass" arrow={false}>{site.email}</Button>
        </div>
      </div>
    </section>
  )
}