import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { BiographySection } from './components/BiographySection'
import { MFLSection } from './components/MFLSection'
import { NaPikeSection } from './components/NaPikeSection'
import { PressSection } from './components/PressSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { FadeIn } from './components/FadeIn'

export default function App() {
  return (
    <div className="relative min-h-screen bg-canvas">
      <div className="pointer-events-none fixed inset-0 bg-page-base" aria-hidden />
      <div className="pointer-events-none fixed inset-0 bg-hero-glow" aria-hidden />
      <div
        className="pointer-events-none fixed inset-0 bg-mesh motion-safe:animate-mesh-breathe"
        aria-hidden
      />
      <div className="grain-dark" aria-hidden />
      <div className="relative z-10">
        <Header />
        <main className="mx-auto max-w-content pb-20 md:pb-28">
          {/* Hero без FadeIn: первый кадр должен бить сразу, без ожидания IntersectionObserver */}
          <Hero />
          <div className="px-5 md:px-10">
            <div className="section-divider my-10 md:my-14" aria-hidden />
            <FadeIn>
              <BiographySection />
            </FadeIn>
            <FadeIn>
              <MFLSection />
            </FadeIn>
            <FadeIn>
              <NaPikeSection />
            </FadeIn>
            <FadeIn>
              <PressSection />
            </FadeIn>
            <FadeIn>
              <ContactSection />
            </FadeIn>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}
