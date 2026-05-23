import Hero from '@/components/Hero'
import { About, Skills, Achievements, Leadership, Education, Contact } from '@/components/sections'
import Projects from '@/components/Projects'
import Nav from '@/components/Nav'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="max-w-4xl mx-auto px-6">
        <Nav />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Leadership />
        <Education />
        <Contact />
        <footer className="py-8 text-center text-sm text-gray-500 border-t border-white/10 mt-0">
          Built with Next.js &amp; Tailwind CSS · Priyadarshan Satyam Bharti © 2025 · IIIT Bhagalpur
        </footer>
      </div>
    </main>
  )
}
