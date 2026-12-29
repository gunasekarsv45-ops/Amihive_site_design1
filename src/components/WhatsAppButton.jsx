import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import Icon from './Icon'
import { site } from '../data/site'

const pop = (delay) => ({
  initial: { scale: 0, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { delay, type: 'spring', stiffness: 260, damping: 18 },
})

export default function WhatsAppButton() {
  return (
    <>
      <motion.div {...pop(1.4)} className="fixed bottom-[88px] right-5 z-40">
        <Link
          to="/contact"
          className="flex h-12 items-center gap-2 rounded-full bg-hive-blue px-5 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(24,8,220,.7)] ring-4 ring-white transition hover:-translate-y-0.5 hover:bg-hive-orange"
        >
          <Icon name="chat" className="size-5" />
          Let&apos;s Chat
        </Link>
      </motion.div>

      <motion.a
        {...pop(1.2)}
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_-10px_rgba(18,140,70,.7)] ring-4 ring-white"
      >
        <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.6-4.1-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.4-.4.5c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.3.1.8-.1 1.4Z" />
        </svg>
      </motion.a>
    </>
  )
}