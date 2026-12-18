import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

// soft orange light that follows the mouse (desktop only)
export default function CursorGlow() {
  const x = useSpring(useMotionValue(-400), { stiffness: 90, damping: 20 })
  const y = useSpring(useMotionValue(-400), { stiffness: 90, damping: 20 })
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const move = (e) => {
      x.set(e.clientX - 250)
      y.set(e.clientY - 250)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])
  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[1] size-[500px] rounded-full bg-[radial-gradient(circle,rgba(243,111,10,.09),transparent_65%)]"
    />
  )
}