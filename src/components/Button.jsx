import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'motion/react'
import Icon from './Icon'

const MLink = motion.create(Link)

// Magnetic button: leans toward the cursor, with a light sweep on hover
// variants: primary (orange) | ghost (white, for light areas) | glass (for blue areas)
export default function Button({ to, href, variant = 'primary', arrow = true, className = '', children, ...rest }) {
  const ref = useRef(null)
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.28)
    y.set((e.clientY - r.top - r.height / 2) * 0.28)
  }
  const leave = () => {
    x.set(0)
    y.set(0)
  }
  const looks = {
    primary: 'bg-hive-orange text-white shadow-[0_14px_34px_-12px_rgba(243,111,10,.8)] hover:bg-hive-deep',
    ghost: 'border border-ink/15 bg-white text-ink shadow-sm hover:border-hive-blue/40 hover:text-hive-blue',
    glass: 'border border-white/35 bg-white/10 text-white backdrop-blur hover:bg-white/20',
  }
  const cls = `group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-[15px] font-semibold transition-colors ${looks[variant]} ${className}`
  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {arrow && <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />}
      </span>
      <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </>
  )
  const props = { ref, onMouseMove: move, onMouseLeave: leave, style: { x, y }, className: cls, ...rest }
  if (to) return <MLink to={to} {...props}>{inner}</MLink>
  if (href) return <motion.a href={href} {...props}>{inner}</motion.a>
  return <motion.button {...props}>{inner}</motion.button>
}