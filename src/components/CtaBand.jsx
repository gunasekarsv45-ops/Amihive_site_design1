import Button from './Button'
import { Reveal, Words } from './Fx'
import { site } from '../data/site'

export default function CtaBand() {
  return (
    <section className="px-5 py-20">
      <Reveal>
        <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-hive-blue via-[#2a1be6] to-[#4a3dff] p-10 text-white shadow-[0_40px_90px_-40px_rgba(24,8,220,.7)] sm:p-16">
          <div className="pointer-events-none absolute -right-20 -top-24 -z-10 size-[420px] animate-drift rounded-full bg-hive-orange/60 blur-[100px]" />
          <svg viewBox="0 0 100 100" className="pointer-events-none absolute -bottom-16 right-8 -z-10 size-72 animate-float text-white/20" aria-hidden="true">
            <polygon points="50,3 93,27 93,73 50,97 7,73 7,27" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <polygon points="50,20 78,36 78,64 50,80 22,64 22,36" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hive-amber">Ready when you are</p>
          <Words text="Let's build your _next _project together." className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl" />
          <p className="mt-5 max-w-xl text-lg text-white/80">Tell us what you need. We will reply with a clear plan, timeline and next steps.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button to="/contact">Start a project</Button>
            <Button href={`mailto:${site.email}`} variant="glass" arrow={false}>{site.email}</Button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}