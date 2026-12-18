import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import Art from './Art'
import Button from './Button'
import Hexes from './Hexes'
import Icon from './Icon'
import Marquee from './Marquee'
import { Counter, Reveal, Words } from './Fx'
import { services, stackRows } from '../data/site'

const card = 'overflow-hidden rounded-2xl border-[5px] border-white bg-white shadow-[0_30px_70px_-26px_rgba(24,8,220,.45)]'

function Chip({ children, icon, className = '', delay = 0 }) {
  return (
    <div className={`absolute ${className}`} style={{ transform: 'translateZ(110px)' }}>
      <div className="animate-float flex items-center gap-2.5 rounded-full border border-ink/10 bg-white py-1.5 pl-1.5 pr-4 text-xs font-semibold text-ink shadow-[0_16px_36px_-14px_rgba(24,8,220,.4)]" style={{ animationDelay: `${delay}s` }}>
        <span className="grid size-7 place-items-center rounded-full bg-hive-orange/15 text-hive-orange">
          <Icon name={icon} className="size-4" />
        </span>
        {children}
      </div>
    </div>
  )
}

export default function Hero() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 70, damping: 16 })
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 70, damping: 16 })

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section onMouseMove={onMove} onMouseLeave={onLeave} className="relative isolate overflow-hidden bg-linear-to-b from-white via-white to-mist pt-32 lg:pt-40">
      {/* background: soft blue + orange light, grid, hexagons */}
      <div className="pointer-events-none absolute -left-32 -top-32 -z-10 size-[560px] animate-drift rounded-full bg-hive-blue/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-1/3 -z-10 size-[480px] animate-drift rounded-full bg-hive-orange/20 blur-[120px] [animation-delay:-7s]" />
      <div className="grid-bg absolute inset-0 -z-10" />
      <Hexes />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-hive-blue/15 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-hive-blue shadow-sm"
          >
            <span className="size-2 rounded-full bg-hive-orange" />
            Software · AI · Web · Mobile
          </motion.span>

          <Words
            as="h1"
            text="We turn bold ideas into _powerful _software."
            delay={0.2}
            className="mt-7 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[4.4rem]"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-ink/65"
          >
            AmiHive Software Solutions designs and builds AI automation, web and mobile apps, e-commerce and secure digital products for growing businesses.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }} className="mt-9 flex flex-wrap gap-4">
            <Button to="/contact">Start a project</Button>
            <Button to="/projects" variant="ghost">View our work</Button>
          </motion.div>

          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.8 }} className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-ink/10 pt-8">
            <div>
              <dt className="sr-only">Services</dt>
              <dd className="font-display text-4xl font-semibold text-ink"><Counter to={services.length} /></dd>
              <p className="mt-1 text-sm text-ink/50">Core services</p>
            </div>
            <div>
              <dt className="sr-only">Steps</dt>
              <dd className="font-display text-4xl font-semibold text-ink"><Counter to={3} /></dd>
              <p className="mt-1 text-sm text-ink/50">Step process</p>
            </div>
            <div>
              <dt className="sr-only">Founded</dt>
              <dd className="font-display text-4xl font-semibold text-hive-orange">2025</dd>
              <p className="mt-1 text-sm text-ink/50">Founded</p>
            </div>
          </motion.dl>
        </div>

        {/* floating 3D photo stack that tilts with the mouse */}
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }} style={{ perspective: 1200 }} className="mx-auto w-full max-w-[560px]">
          <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }} className="relative h-[400px] sm:h-[500px]">
            <div className="absolute left-0 top-[14%] w-[80%]" style={{ transform: 'translateZ(0px)' }}>
              <div className={`${card} aspect-[400/260]`}><Art kind="dash" priority /></div>
            </div>
            <div className="absolute right-0 top-0 w-[44%]" style={{ transform: 'translateZ(60px)' }}>
              <div className={`${card} aspect-[400/260] animate-float`}><Art kind="chat" priority /></div>
            </div>
            <div className="absolute bottom-0 left-[8%] w-[42%]" style={{ transform: 'translateZ(90px)' }}>
              <div className={`${card} aspect-[400/260] animate-float [animation-delay:-2s]`}><Art kind="mobile" priority /></div>
            </div>
            <div className="absolute bottom-[7%] right-0 w-[46%]" style={{ transform: 'translateZ(75px)' }}>
              <div className={`${card} aspect-[400/260] animate-float [animation-delay:-4s]`}><Art kind="shield" priority /></div>
            </div>
            <Chip icon="spark" className="left-[2%] top-[2%]">AI Automation</Chip>
            <Chip icon="lock" className="right-[4%] top-[47%]" delay={1.5}>Secure by design</Chip>
            <Chip icon="bolt" className="left-[40%] bottom-[2%]" delay={3}>Fast delivery</Chip>
          </motion.div>
        </motion.div>
      </div>

      <Reveal y={0} className="space-y-4 border-y border-ink/10 bg-mist/70 py-6">
        <Marquee items={stackRows[0]} />
        <Marquee items={stackRows[1]} reverse />
      </Reveal>
    </section>
  )
}