import AnnouncementBar from '@/components/AnnouncementBar'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import TrustBar from '@/components/TrustBar'
import Services from '@/components/Services'
import StatsCounter from '@/components/StatsCounter'
import About from '@/components/About'
import WhyChooseUs from '@/components/WhyChooseUs'
import Process from '@/components/Process'
import Testimonials from '@/components/Testimonials'
import ImpactBanner from '@/components/ImpactBanner'
import FAQ from '@/components/FAQ'
import CTA from '@/components/CTA'
import FooterCTA from '@/components/FooterCTA'
import Footer from '@/components/Footer'
import MobileBottomNav from '@/components/MobileBottomNav'

export default function Home() {
  return (
    <>
      <div className="fixed top-0 w-full z-50">
        <AnnouncementBar />
        <Header />
      </div>
      <main className="pt-[calc(2rem+5rem)] pb-16 md:pb-0">
        <Hero />
        <TrustBar />
        <Services />
        <StatsCounter />
        <About />
        <WhyChooseUs />
        <Process />
        <Testimonials />
        <ImpactBanner />
        <FAQ />
        <CTA />
        <FooterCTA />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  )
}
