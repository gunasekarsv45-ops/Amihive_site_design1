import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, animate, motion } from 'motion/react'
import { toTop } from './Fx'

const HEX = '50,3 93,27 93,73 50,97 7,73 7,27'
const LOGO_HEX = '32,2 59,17.5 59,46.5 32,62 5,46.5 5,17.5'

/* ------------------------------------------------------------------ */
/*  1) First-load screen: a hexagon draws itself while the % counts up */
/* ------------------------------------------------------------------ */
export function Preloader({ onDone }) {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    let timer
    const c = animate(0, 100, {
      duration: 2.6,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setPct(Math.round(v)),
      onComplete: () => {
        timer = setTimeout(onDone, 350)
      },
    })
    return () => {
      c.stop()
      clearTimeout(timer)
    }
  }, [onDone])

  const stage = pct < 30 ? 'Designing ideas' : pct < 60 ? 'Building the stack' : pct < 88 ? 'Securing everything' : 'Launching'

  return (
    <motion.div
      aria-hidden="true"
      initial={{ clipPath: 'circle(150% at 50% 50%)' }}
      animate={{ clipPath: 'circle(150% at 50% 50%)' }}
      exit={{ clipPath: 'circle(0% at 50% 50%)', transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-white"
    >
      {/* soft light + grid */}
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -left-24 -top-24 size-[480px] animate-drift rounded-full bg-hive-blue/15 blur-[110px]" />
      <div className="absolute -bottom-24 -right-24 size-[440px] animate-drift rounded-full bg-hive-orange/25 blur-[110px] [animation-delay:-6s]" />

      <div className="relative flex flex-col items-center">
        {/* hexagon + orbiting hexes */}
        <motion.div
          exit={{ scale: 1.35, opacity: 0, transition: { duration: 0.5 } }}
          className="relative grid size-[250px] place-items-center"
        >
          <div className="absolute inset-0 animate-orbit">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="absolute left-1/2 top-1/2 size-0" style={{ transform: `rotate(${i * 60}deg) translateY(-118px)` }}>
                <svg viewBox="0 0 100 100" className={`absolute -left-2.5 -top-2.5 size-5 ${i % 2 ? 'text-hive-blue' : 'text-hive-orange'}`}>
                  <polygon points={HEX} fill="currentColor" />
                </svg>
              </span>
            ))}
          </div>

          <motion.svg viewBox="0 0 100 100" className="relative size-[170px] overflow-visible" animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
            <defs>
              <linearGradient id="pl-stroke" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#1808dc" />
                <stop offset="1" stopColor="#f36f0a" />
              </linearGradient>
              <linearGradient id="pl-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ffb35c" />
                <stop offset="1" stopColor="#f36f0a" />
              </linearGradient>
            </defs>
            <polygon points={HEX} fill="none" stroke="#1808dc" strokeOpacity=".12" strokeWidth="3" strokeLinejoin="round" />
            <polygon points={HEX} fill="none" stroke="url(#pl-stroke)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - pct / 100} />
            <g style={{ opacity: Math.min(1, pct / 55), transformOrigin: '50px 50px', transform: `scale(${0.5 + Math.min(1, pct / 100) * 0.12})` }}>
              <g transform="translate(18 18)">
                <polygon points={LOGO_HEX} fill="url(#pl-fill)" />
                <path d="M23 23 14 32l9 9M41 23l9 9-9 9M35 21l-6 22" fill="none" stroke="#1808dc" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          </motion.svg>
        </motion.div>

        {/* wordmark */}
        <div className="-mt-2 flex font-display text-4xl font-bold tracking-tight text-ink">
          {'Ami'.split('').map((c, i) => (
            <motion.span key={`a${i}`} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              {c}
            </motion.span>
          ))}
          {'Hive'.split('').map((c, i) => (
            <motion.span key={`h${i}`} className="text-hive-orange" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.36 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              {c}
            </motion.span>
          ))}
        </div>

        {/* status + progress */}
        <div className="mt-5 h-5 text-sm font-medium text-ink/55">
          <AnimatePresence mode="wait">
            <motion.p key={stage} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: 0.25 }}>
              {stage}…
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="mt-4 h-1.5 w-64 overflow-hidden rounded-full bg-ink/10">
          <div className="h-full rounded-full bg-linear-to-r from-hive-blue via-hive-sky to-hive-orange" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-3 font-display text-sm font-semibold tabular-nums text-ink/70">{String(pct).padStart(2, '0')}%</p>
      </div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  2) Page change: blue + orange curtain rises, a hex spinner turns,  */
/*     then the curtain lifts away to show the new page.               */
/* ------------------------------------------------------------------ */
function Curtain() {
  const t = { duration: 1.25, times: [0, 0.36, 0.48, 1], ease: [0.76, 0, 0.24, 1] }
  const layer = (bg, z, delay) => (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 ${bg}`}
      style={{ zIndex: z }}
      initial={{ scaleY: 0, originY: 1 }}
      animate={{ scaleY: [0, 1, 1, 0], originY: [1, 1, 0, 0] }}
      transition={{ ...t, delay }}
    />
  )
  return (
    <>
      {layer('bg-linear-to-br from-hive-blue to-[#3b2ff0]', 91, 0)}
      {layer('bg-hive-orange', 90, 0.12)}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[92] grid place-items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 1, 0, 0] }}
        transition={{ duration: 1.25, times: [0, 0.3, 0.4, 0.6, 0.78, 1] }}
      >
        <svg viewBox="0 0 100 100" className="size-20 animate-spin overflow-visible [animation-duration:1.2s]">
          <polygon points={HEX} fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="4" strokeLinejoin="round" />
          <polygon points={HEX} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="100" strokeDasharray="28 72" />
        </svg>
      </motion.div>
    </>
  )
}

export default function PageTransition({ render }) {
  const location = useLocation()
  const prev = useRef(location.pathname)
  const [curtainKey, setCurtainKey] = useState(null)

  useEffect(() => {
    if (prev.current !== location.pathname) {
      prev.current = location.pathname
      setCurtainKey(location.pathname)
    }
  }, [location.pathname])

  return (
    <>
      {curtainKey && <Curtain key={curtainKey} />}
      <AnimatePresence mode="wait" onExitComplete={() => toTop(true)}>
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] } }}
          exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}
        >
          {render(location)}
        </motion.main>
      </AnimatePresence>
    </>
  )
}