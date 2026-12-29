import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import PageHeader from '../components/PageHeader'
import Icon from '../components/Icon'
import CtaBand from '../components/CtaBand'
import { faqs } from '../data/site'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <PageHeader crumb="FAQ" art="chat" title="Common _questions." text="What you need to know before we start working together." />

      <section className="grid w-full items-start gap-4 px-4 py-10 lg:grid-cols-2 lg:px-10">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <div key={f.q} className={`card rounded-2xl ${isOpen ? 'border-hive-orange/50!' : ''}`}>
              <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 p-5 text-left">
                <span className="font-display font-semibold text-ink">{f.q}</span>
                <span className={`grid size-9 shrink-0 place-items-center rounded-full transition ${isOpen ? 'rotate-45 bg-hive-orange text-white' : 'bg-mist-2 text-hive-blue'}`}>
                  <Icon name="plus" className="size-4" />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-5 pb-5 leading-relaxed text-ink/65">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </section>

      <CtaBand />
    </>
  )
}