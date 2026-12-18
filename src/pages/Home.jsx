import Hero from '../components/Hero'
import ServicesBento from '../components/ServicesBento'
import Approach from '../components/Approach'
import Why from '../components/Why'
import ProjectsPreview from '../components/ProjectsPreview'
import Testimonials from '../components/Testimonials'
import CtaBand from '../components/CtaBand'

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesBento />
      <Approach />
      <Why />
      <ProjectsPreview />
      <Testimonials />
      <CtaBand />
    </>
  )
}