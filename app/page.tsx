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
        <section id="resume" aria-labelledby="resume-title" className="section-border flex flex-wrap items-center justify-between gap-5 py-12">
          <div>
            <h2 id="resume-title" className="font-display text-3xl font-bold">Résumé</h2>
            <p className="mt-2 text-sm text-gray-400">My education, technical skills, and selected projects in one PDF.</p>
          </div>
          <a
            href="/Priyadarshan-Satyam-Bharti-Resume.pdf"
            download="Priyadarshan-Satyam-Bharti-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-700"
          >
            Download résumé (PDF) <span aria-hidden="true">↓</span>
          </a>
        </section>
        <Contact />
      </div>
    </main>
  )
}
