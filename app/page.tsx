import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import VideoHero from "@/components/VideoHero"
import Services from "@/components/Services"
import About from "@/components/About"
import Portfolio from "@/components/Portfolio"
import PerformanceMetrics from "@/components/PerformanceMetrics"
import Testimonials from "@/components/Testimonials"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <Navbar />
      <Hero />
      <VideoHero />
      <Services />
      <About />
      <PerformanceMetrics />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
