import { motion } from 'motion/react'
import Art from './Art'
import Button from './Button'
import Hexes from './Hexes'
import Marquee from './Marquee'
import { Reveal, Words } from './Fx'
import { stackRows } from '../data/site'

const card = 'aspect-[16/10] overflow-hidden rounded-2xl border-4 border-white shadow-[0_24px_60px_-28px_rgba(24,8,220,.45)]'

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

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="grid grid-cols-2 gap-4">
          {['dash', 'cpu', 'mobile', 'shield'].map((kind) => (
            <div key={kind} className={card}>
              <Art kind={kind} priority />
            </div>
          ))}
        </motion.div>
      </div>

      <Reveal y={0} className="space-y-4 border-y border-ink/10 bg-mist/70 py-6">
        <Marquee items={stackRows[0]} />
        <Marquee items={stackRows[1]} reverse />
      </Reveal>
    </section>
  )
}