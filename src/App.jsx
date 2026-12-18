import { useCallback, useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'motion/react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import PageTransition, { Preloader } from './components/PageTransition'
import CursorGlow from './components/CursorGlow'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Projects from './pages/Projects'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const done = useCallback(() => setLoaded(true), [])

  // smooth, inertial scrolling
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.1 })
    window.__lenis = lenis
    let id
    const raf = (t) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
      window.__lenis = null
    }
  }, [])

  // no scrolling while the loading screen is showing
  useEffect(() => {
    document.body.style.overflow = loaded ? '' : 'hidden'
  }, [loaded])

  return (
    <>
      <AnimatePresence>{!loaded && <Preloader key="preloader" onDone={done} />}</AnimatePresence>
      <CursorGlow />
      {loaded && (
        <>
          <Navbar />
          <PageTransition
            render={(location) => (
              <>
                <Routes location={location}>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<Home />} />
                </Routes>
                <Footer />
              </>
            )}
          />
          <WhatsAppButton />
        </>
      )}
    </>
  )
}