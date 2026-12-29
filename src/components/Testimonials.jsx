import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

// granite blocks
const GraniteLogo = () => (
  <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
    <rect width="64" height="64" fill="#0b0d2b" />
    <path d="M12 46 25 22l9 15 6-9 12 18Z" fill="#e8ecff" />
    <path d="M25 22 34 37l-5 9H12Z" fill="#9aa3c7" />
    <rect x="12" y="48" width="40" height="4" rx="2" fill="#f36f0a" />
  </svg>
)

// needle and thread
const StitchLogo = () => (
  <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
    <rect width="64" height="64" fill="#151515" />
    <path d="M45 15 17 49" stroke="#d9b25f" strokeWidth="4" strokeLinecap="round" />
    <circle cx="42" cy="19" r="1.8" fill="#151515" />
    <path d="M42 19c-18-12-30 6-12 13s10 24-8 14" fill="none" stroke="#f36f0a" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
)

// batter bowl
const BatterLogo = () => (
  <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
    <rect width="64" height="64" fill="#fff4e8" />
    <path d="M12 31h40c0 12-9 20-20 20s-20-8-20-20Z" fill="#d45a00" />
    <ellipse cx="32" cy="31" rx="20" ry="6" fill="#fff" stroke="#d45a00" strokeWidth="2" />
    <path d="M32 23c0-9 7-12 14-11-1 8-6 12-14 11Z" fill="#2f9e44" />
  </svg>
)

// real logo files in public/clients will replace these drawings automatically
const list = [
  { name: 'Pn Granites', role: 'Granite Supplier', stars: 5, Logo: GraniteLogo, file: '/clients/pn-granites.png', quote: 'The team delivered exceptional quality and a seamless experience. Their creativity, attention to detail, and commitment to our vision were outstanding.' },
  { name: 'StitchCraft Artistry', role: 'Aari work Specialist', stars: 4, Logo: StitchLogo, file: '/clients/stitchcraft.png', quote: 'A reliable and highly skilled team. They handled our project with professionalism, clear communication, and strong technical expertise.' },
  { name: 'Master', role: 'Dosa and idli batter Supplier', stars: 5, Logo: BatterLogo, file: '/clients/master.png', quote: 'Their strategic approach and innovative ideas helped elevate our brand’s digital presence. Truly a partner you can trust.' },
]

const arrow = 'grid size-12 shrink-0 place-items-center rounded-full bg-hive-orange text-2xl text-white transition hover:scale-110 hover:bg-hive-deep'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const t = list[i]
  const go = (step) => setI((v) => (v + step + list.length) % list.length)

  // auto change every 4 seconds, repeats forever
  useEffect(() => {
    const id = setTimeout(() => go(1), 4000)
    return () => clearTimeout(id)
  }, [i])

  return (
    <section className="w-full bg-mist px-4 py-12 text-center lg:px-10">
      <h2 className="font-display text-[clamp(1.6rem,2.4vw,2.5rem)] font-semibold tracking-tight text-hive-orange">Client Testimonials</h2>
      <p className="mt-2 text-ink/60">Real feedback from clients who trusted us with their digital journey</p>

      <div className="mt-8 flex items-center justify-between gap-4">
        <button onClick={() => go(-1)} aria-label="Previous testimonial" className={arrow}>‹</button>

        <div className="min-h-[300px] min-w-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.figure key={t.name} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.4 }}>
              <div className="relative mx-auto size-28 overflow-hidden rounded-full border-4 border-hive-orange bg-white">
                <t.Logo />
                <img src={t.file} alt={t.name} onError={(e) => (e.currentTarget.style.display = 'none')} className="absolute inset-0 h-full w-full bg-white object-contain" />
              </div>
              <figcaption className="mt-4">
                <p className="font-display text-lg font-semibold text-ink">{t.name}</p>
                <p className="text-sm text-ink/55">{t.role}</p>
              </figcaption>
              <blockquote className="mx-auto mt-4 max-w-3xl text-lg italic leading-relaxed text-ink/75">“{t.quote}”</blockquote>
              <p className="mt-4 text-2xl text-hive-orange" aria-label={`${t.stars} out of 5 stars`}>{'★'.repeat(t.stars)}</p>
            </motion.figure>
          </AnimatePresence>
        </div>

        <button onClick={() => go(1)} aria-label="Next testimonial" className={arrow}>›</button>
      </div>

      <p className="text-sm text-hive-orange"><span className="text-2xl font-bold text-ink">{i + 1}</span> / {list.length}</p>
    </section>
  )
}