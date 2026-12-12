import Image from 'next/image'

export default function Hero() {
  return (
    <section className="grid sm:grid-cols-[1fr_220px] gap-10 items-center py-12 md:py-20 section-border">
      <div>
        <h1 className="font-display font-extrabold text-4xl md:text-6xl leading-tight tracking-tight mb-4">
          
          <span className="gradient-text">Priyadarshan</span>
          <br />Satyam Bharti
        </h1>
        <p className="text-gray-400 text-base max-w-md mb-7 leading-relaxed">
          I build full-stack software and applied AI systems. At IIIT Bhagalpur, my work ranges from analysing lung sounds to helping students search their college handbook.
        </p>
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="bg-purple-900/40 border border-purple-600 text-purple-300 text-xs font-semibold px-4 py-1.5 rounded-full">
            Available for SDE / AI internships
          </span>
          <span className="bg-white/5 border border-white/10 text-gray-400 text-xs px-4 py-1.5 rounded-full">
            ECE '27
          </span>
        </div>
        <div className="flex gap-3 flex-wrap">
          <a className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-6 py-3 rounded-lg" href="#projects">Explore projects ↓</a>
          <a
            href="https://github.com/saty62"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/20 hover:border-cyan-400 text-sm font-medium px-5 py-3 rounded-lg"
          >
            GitHub Profile
          </a>
          <a
            href="https://www.linkedin.com/in/priyadarshan-satyam-bharti-2904a228b/"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/20 hover:border-cyan-400 hover:text-cyan-400 text-sm font-medium px-6 py-3 rounded-lg transition"
          >
            LinkedIn
          </a>
          <a
            href="mailto:satyampriyadarshan62@gmail.com"
            className="border border-white/20 hover:border-cyan-400 hover:text-cyan-400 text-sm font-medium px-6 py-3 rounded-lg transition"
          >
            Email Me
          </a>
        </div>
      </div>

      <div className="relative w-[220px] mx-auto">
        <div className="absolute inset-[-8px] rounded-3xl border border-purple-600/40" />
        <div className="w-[220px] h-[260px] rounded-2xl overflow-hidden border-2 border-white/10 relative">
          <Image
            src="/profile.jpg"
            alt="Priyadarshan Satyam Bharti"
            fill
            className="object-cover object-top"
            priority
          />
        </div>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#13131a] border border-white/10 px-3 py-1.5 rounded-full text-xs text-cyan-400 flex items-center gap-2 whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
          Open to opportunities
        </div>
      </div>
    </section>
  )
}
