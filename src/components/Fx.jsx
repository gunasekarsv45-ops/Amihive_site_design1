import { Fragment, useEffect, useRef } from 'react'
import { motion, animate, useInView, useSpring } from 'motion/react'

// scroll to the top (uses the smooth-scroll engine when it is running)
export function toTop(immediate = false) {
  if (window.__lenis) window.__lenis.scrollTo(0, { immediate })
  else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
}

// Headline reveal: each word rises out of a mask with a blur-in.
// Put "_" in front of a word to colour it orange.
export function Words({ text, as = 'h2', className = '', delay = 0 }) {
  const Tag = motion[as]
  const words = text.split(' ')
  return (
    <Tag
      className={className}
      aria-label={text.replaceAll('_', '')}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
    >
      {words.map((w, i) => {
        const accent = w.startsWith('_')
        return (
          <Fragment key={i}>
            <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.14em] align-bottom -mb-[0.14em]">
              <motion.span
                className={`inline-block origin-bottom-left ${accent ? 'text-grad' : ''}`}
                variants={{
                  hidden: { y: '110%', rotate: 5, opacity: 0, filter: 'blur(8px)' },
                  show: { y: 0, rotate: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                {accent ? w.slice(1) : w}
              </motion.span>
            </span>{' '}
          </Fragment>
        )
      })}
    </Tag>
  )
}

export function Reveal({ children, delay = 0, y = 32, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v) + suffix
      },
    })
    return () => c.stop()
  }, [inView, to, suffix])
  return <span ref={ref}>0{suffix}</span>
}

// 3D tilt that follows the cursor
export function Tilt({ children, className = '', max = 7 }) {
  const ref = useRef(null)
  const rx = useSpring(0, { stiffness: 160, damping: 16 })
  const ry = useSpring(0, { stiffness: 160, damping: 16 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }
  return (
    <motion.div ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }} className={className}>
      {children}
    </motion.div>
  )
}

// Card with a cursor-following orange spotlight + animated border on hover
export function Spot({ children, className = '' }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <div onMouseMove={move} className={`card spot glow-border relative overflow-hidden ${className}`}>
      {children}
    </div>
  )
}

export function SectionHead({ eyebrow, title, text, center = false, className = '' }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      <Reveal y={14}>
        <span className="inline-flex items-center gap-2 rounded-full border border-hive-blue/15 bg-hive-blue/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-hive-blue">
          <span className="size-1.5 rounded-full bg-hive-orange" />
          {eyebrow}
        </span>
      </Reveal>
      <Words text={title} className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl" />
      {text && (
        <Reveal delay={0.15} y={16}>
          <p className="mt-5 text-lg leading-relaxed text-ink/65">{text}</p>
        </Reveal>
      )}
    </div>
  )
}