import Hero from '@/components/Hero'
import { About, Skills, Achievements, Leadership, Education, Contact } from '@/components/sections'
import Projects from '@/components/Projects'
import Nav from '@/components/Nav'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="max-w-6xl mx-auto px-6">
        <Nav />
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Achievements />
        <Leadership />
        <Education />
        <Contact />
      </div>
    </main>
  )
}
