import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Facts from './components/Facts'
import Work from './components/Work'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { published } from './data/site'
import { projects } from './data/projects'
import { services } from './data/services'
import { testimonials } from './data/proof'

const CaseStudy = lazy(() => import('./components/CaseStudy'))

const liveProjects = published(projects)
const liveTestimonials = published(testimonials)

// Case studies are deep-linkable at #work/<slug>.
function slugFromHash() {
  const match = window.location.hash.match(/^#work\/([\w-]+)$/)
  return match && liveProjects.some((p) => p.slug === match[1]) ? match[1] : null
}

export default function App() {
  const [openSlug, setOpenSlug] = useState(slugFromHash)
  const [caseStudyLoaded, setCaseStudyLoaded] = useState(openSlug !== null)
  const [inquiry, setInquiry] = useState(null)

  const openProject = useMemo(() => liveProjects.find((p) => p.slug === openSlug) ?? null, [openSlug])

  useEffect(() => {
    const onHash = () => {
      const slug = slugFromHash()
      setOpenSlug(slug)
      if (slug) setCaseStudyLoaded(true)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const open = useCallback((slug) => {
    setCaseStudyLoaded(true)
    setOpenSlug(slug)
    history.replaceState(null, '', `#work/${slug}`)
  }, [])

  const close = useCallback(() => {
    setOpenSlug(null)
    if (window.location.hash.startsWith('#work/')) history.replaceState(null, '', '#work')
  }, [])

  // From a service card: { service }. From a case study: the project.
  const ask = useCallback((source) => {
    if (source.slug) {
      const service = services.find((s) => s.example === source.slug)
      setInquiry({ service: service?.id, message: `We are looking for something similar to ${source.title}.\n\n` })
    } else {
      setInquiry({ service: source.service })
    }
  }, [])

  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Facts liveCount={liveProjects.length} />
        <Work projects={liveProjects} onOpen={open} />
        <Services projects={liveProjects} onAsk={ask} onOpen={open} />
        <Testimonials items={liveTestimonials} />
        <Contact inquiry={inquiry} />
      </main>
      <Footer />
      {caseStudyLoaded && (
        <Suspense fallback={null}>
          <CaseStudy project={openProject} onClose={close} onAsk={ask} />
        </Suspense>
      )}
    </>
  )
}
