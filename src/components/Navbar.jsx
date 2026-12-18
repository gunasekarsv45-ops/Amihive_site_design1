import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import Logo from './Logo'
import Icon from './Icon'
import { navLinks, site } from '../data/site'

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const current = hover ?? pathname

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed left-0 top-0 z-[70] h-[3px] w-full origin-left bg-linear-to-r from-hive-blue via-hive-orange to-hive-amber" />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-4 z-[60] flex justify-center px-4"
      >
        <nav className="flex w-full max-w-5xl items-center justify-between rounded-full border border-ink/10 bg-white/80 py-2 pl-5 pr-2 shadow-[0_14px_44px_-18px_rgba(24,8,220,.35)] backdrop-blur-xl">
          <Link to="/" aria-label="AmiHive home">
            <Logo />
          </Link>

          <ul className="hidden items-center lg:flex" onMouseLeave={() => setHover(null)}>
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} onMouseEnter={() => setHover(l.to)} className={({ isActive }) => `relative block px-4 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-hive-blue' : 'text-ink/60 hover:text-ink'}`}>
                  {current === l.to && (
                    <motion.span layoutId="nav-pill" transition={{ type: 'spring', stiffness: 400, damping: 34 }} className="absolute inset-0 rounded-full bg-mist-2" />
                  )}
                  <span className="relative">{l.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link to="/contact" className="hidden rounded-full bg-hive-orange px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(243,111,10,.8)] transition hover:bg-hive-deep sm:block">
              Let&apos;s talk
            </Link>
            <button onClick={() => setOpen((v) => !v)} aria-label="Menu" aria-expanded={open} className="grid size-11 place-items-center rounded-full bg-mist-2 text-ink lg:hidden">
              <Icon name={open ? 'close' : 'menu'} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[55] flex flex-col justify-center bg-white/95 px-8 backdrop-blur-2xl"
          >
            <ul className="space-y-1">
              {navLinks.map((l, i) => (
                <motion.li key={l.to} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                  <NavLink to={l.to} className={({ isActive }) => `block py-2 font-display text-4xl font-semibold ${isActive ? 'text-hive-orange' : 'text-ink'}`}>
                    {l.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <p className="mt-10 text-sm text-ink/55">{site.email} · {site.phone}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}