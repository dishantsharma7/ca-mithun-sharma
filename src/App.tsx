import { useCallback, useState } from 'react'
import { Coverage } from './components/Coverage'
import { Contact } from './components/Contact'
import { Faq } from './components/Faq'
import { Firm } from './components/Firm'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { PracticeAreas } from './components/PracticeAreas'
import { enquiryOptions, type Service } from './data/site'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()
  const [requirement, setRequirement] = useState<string>(enquiryOptions[0])
  const [enquiryNonce, setEnquiryNonce] = useState(0)
  const [announcement, setAnnouncement] = useState('')

  const handleEnquire = useCallback((service: Service) => {
    setRequirement(service.enquiry)
    setEnquiryNonce((value) => value + 1)
    setAnnouncement(`Enquiry prepared for ${service.enquiry}. Add your name to continue.`)

    // On desktop the form sits beside the contact details, so reveal the whole section.
    // On phones it is stacked below them — scroll straight to the form itself.
    const narrow = window.matchMedia('(max-width: 959px)').matches
    const target = document.getElementById(narrow ? 'enquiry' : 'contact')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <PracticeAreas onEnquire={handleEnquire} />
        <Firm />
        <Coverage />
        <Faq />
        <Contact
          requirement={requirement}
          onRequirementChange={setRequirement}
          enquiryNonce={enquiryNonce}
        />
      </main>

      <Footer />

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </>
  )
}
