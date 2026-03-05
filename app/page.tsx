import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import About from "@/components/About"
import TechStack from "@/components/TechStack"
import Impact from "@/components/Impact"
import Experience from "@/components/Experience"
import Projects from "@/components/Projects"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function Home() {

  return (

    <main className="min-h-screen">

      <Navbar />

      <Hero />

      <About />

      <TechStack />

      <Impact />

      <Experience />

      <Projects />

      <Contact />

      <Footer />

    </main>

  )

}