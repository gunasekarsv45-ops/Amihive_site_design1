import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import PageHeader from '../components/PageHeader'
import Icon from '../components/Icon'
import Button from '../components/Button'
import Art from '../components/Art'
import CtaBand from '../components/CtaBand'
import { Reveal } from '../components/Fx'
import { faqs } from '../data/site'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <PageHeader crumb="FAQ" art="chat" title="Answers to _common questions." text="Everything you need to know before we start working together." />

      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-10 pt-4 lg:grid-cols-[1.4fr_.8fr]">
        <div className="space-y-4">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className={`card rounded-2xl transition-all ${isOpen ? 'border-hive-orange/50! shadow-[0_24px_50px_-26px_rgba(243,111,10,.5)]' : 'hover:border-hive-blue/30!'}`}>
                  <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 p-6 text-left">
                    <span className="font-display text-lg font-semibold text-ink">{f.q}</span>
                    <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-hive-orange text-white' : 'bg-mist-2 text-hive-blue'}`}>
                      <Icon name="plus" className="size-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                        <p className="px-6 pb-6 leading-relaxed text-ink/65">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <Reveal delay={0.2}>
            <div className="card overflow-hidden rounded-3xl">
              <div className="aspect-[400/260] overflow-hidden"><Art kind="team" /></div>
              <div className="p-7">
                <h3 className="font-display text-2xl font-semibold text-ink">Still have questions?</h3>
                <p className="mt-2 leading-relaxed text-ink/60">Send us a message and we will get back to you with a clear answer.</p>
                <Button to="/contact" className="mt-6">Contact us</Button>
              </div>
            </div>
          </Reveal>
        </aside>
      </section>

      <CtaBand />
    </>
  )
}