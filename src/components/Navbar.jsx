import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import Logo from './Logo'
import Icon from './Icon'
import { navLinks, site } from '../data/site'

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed left-0 top-0 z-[70] h-[3px] w-full origin-left bg-linear-to-r from-hive-blue via-hive-orange to-hive-amber" />

      <header className="fixed inset-x-0 top-0 z-[60] border-b border-ink/10 bg-white/90 backdrop-blur-xl">
        <nav className="flex h-[72px] w-full items-center justify-between px-4 lg:px-10">
          <Link to="/" aria-label="AmiHive home">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-2 lg:flex">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} className={({ isActive }) => `relative block px-4 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-hive-blue' : 'text-ink/60 hover:text-ink'}`}>
                  {({ isActive }) => (
                    <>
                      {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-mist-2" />}
                      <span className="relative">{l.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link to="/contact" className="hidden rounded-full bg-hive-orange px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-hive-deep sm:block">
              Let&apos;s talk
            </Link>
            <button onClick={() => setOpen((v) => !v)} aria-label="Menu" aria-expanded={open} className="grid size-11 place-items-center rounded-full bg-mist-2 text-ink lg:hidden">
              <Icon name={open ? 'close' : 'menu'} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div data-lenis-prevent initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[55] flex flex-col justify-center bg-white px-8">
            <ul className="space-y-1">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} className={({ isActive }) => `block py-2 font-display text-3xl font-semibold ${isActive ? 'text-hive-orange' : 'text-ink'}`}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm text-ink/55">{site.email} · {site.phone}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}