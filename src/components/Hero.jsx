import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Button from './Button'
import Hexes from './Hexes'
import Marquee from './Marquee'
import { Words } from './Fx'

const slides = ['/hero/1.jpg', '/hero/2.jpg', '/hero/3.jpg', '/hero/4.jpg']

function Slider() {
  const [i, setI] = useState(0)

  // load all images first, so there is no blank frame while sliding
  useEffect(() => {
    slides.forEach((src) => {
      new Image().src = src
    })
  }, [])

  useEffect(() => {
    const id = setTimeout(() => setI((v) => (v + 1) % slides.length), 3500)
    return () => clearTimeout(id)
  }, [i])

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-4 border-white bg-mist-2 shadow-[0_24px_60px_-28px_rgba(24,8,220,.45)]">
      <AnimatePresence initial={false}>
        <motion.img
          key={slides[i]}
          src={slides[i]}
          alt="AmiHive team at work"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-ink/50 px-3 py-2">
        {slides.map((s, n) => (
          <button
            key={s}
            onClick={() => setI(n)}
            aria-label={`Show image ${n + 1}`}
            className={`h-2 rounded-full transition-all ${n === i ? 'w-7 bg-hive-orange' : 'w-2 bg-white'}`}
          />
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-linear-to-b from-white to-mist pt-28">
      <div className="grid-bg absolute inset-0 -z-10" />
      <Hexes />

      <div className="grid w-full items-center gap-10 px-4 pb-14 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="text-sm font-semibold text-hive-blue">Software, AI, web and mobile</p>
          <Words
            as="h1"
            text="Bold ideas. _Powerful _software."
            delay={0.2}
            className="mt-4 font-display text-[clamp(1.8rem,3vw,3.25rem)] font-semibold leading-tight tracking-tight text-ink"
          />
          <p className="mt-4 max-w-xl leading-relaxed text-ink/65">
            We build AI automation, web and mobile apps, e-commerce and secure business software.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Button to="/contact">Start a project</Button>
            <Button to="/projects" variant="ghost">View our work</Button>
          </div>
        </div>

        <Slider />
      </div>

      <div className="border-y border-ink/10 bg-mist/70 py-8">
        <Marquee />
      </div>
    </section>
  )
}