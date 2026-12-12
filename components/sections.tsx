export function About() {
  return (
    <section id="about" className="py-16 section-border">
      <p className="text-xs font-semibold tracking-widest text-purple-400 uppercase mb-3">About</p>
      <h2 className="font-display font-bold text-3xl mb-8">Who I am</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-3">Background</h3>
          <p className="text-sm leading-relaxed">
            B.Tech ECE student at IIIT Bhagalpur, passionate about building full-stack web apps
            and AI-powered tools. I blend engineering fundamentals with modern software development
            to create scalable, production-ready applications.
          </p>
          <div className="flex gap-6 mt-5">
            {[['500+','DSA Problems'],['3★','CodeChef'],['1605','Max Rating']].map(([n,l])=>(
              <div key={l} className="text-center">
                <div className="font-display font-bold text-2xl text-cyan-400">{n}</div>
                <div className="text-xs text-gray-500 mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3 className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-3">What I do</h3>
          <p className="text-sm leading-relaxed">
            I build end-to-end web applications — from responsive frontends with React & Next.js
            to robust REST APIs and databases. I integrate AI capabilities (OpenAI, Ollama) to
            create intelligent developer tools. National Hackathon finalist with leadership experience
            managing 100+ volunteers.
          </p>
        </div>
      </div>
    </section>
  )
}

const skillGroups = [
  { label: 'Languages', tags: ['C++', 'JavaScript', 'TypeScript', 'Python', 'C', 'SQL', 'HTML5', 'CSS3'] },
  { label: 'Frontend', tags: ['React.js', 'Next.js', 'Tailwind CSS', 'Redux', 'Socket.IO', 'Monaco Editor'] },
  { label: 'Backend', tags: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'WebContainers', 'NextAuth'] },
  { label: 'Database & Tools', tags: ['MongoDB', 'MySQL', 'Prisma ORM', 'Git/GitHub', 'Postman', 'Linux', 'Cloudinary'] },
  { label: 'AI & GenAI', tags: ['OpenAI API', 'Ollama', 'LangGraph', 'FAISS', 'Groq', 'scikit-learn'] },
  { label: 'Core CS', tags: ['DSA', 'System Design', 'OOP', 'DBMS', 'OS', 'CN', 'CI/CD'] },
]

export function Skills() {
  return (
    <section id="skills" className="py-16 section-border">
      <p className="text-xs font-semibold tracking-widest text-purple-400 uppercase mb-3">Skills</p>
      <h2 className="font-display font-bold text-3xl mb-8">Tech stack</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skillGroups.map(g => (
          <div key={g.label} className="bg-[#13131a] border border-white/10 rounded-xl p-5">
            <h3 className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-3">{g.label}</h3>
            <div className="flex flex-wrap gap-1.5">
              {g.tags.map(t => <span key={t} className="skill-tag">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const achievements = [
  { icon: '🏆', color: 'bg-amber-900/30 border-amber-600/30', title: 'National Hackathon Finalist', desc: 'Selected as finalist in a National Level Hackathon held in Mumbai — innovation, problem-solving & collaborative development.' },
  { icon: '⭐', color: 'bg-blue-900/30 border-blue-600/30', title: 'CodeChef 2-Star (max 1544)', desc: 'Consistent performance in competitive programming contests with strong algorithmic problem-solving.' },
  { icon: '💻', color: 'bg-purple-900/30 border-purple-600/30', title: '500+ DSA Problems', desc: 'Mastered 500+ problems across LeetCode, GeeksForGeeks, CodeChef, and Codeforces.' },
  { icon: '🤝', color: 'bg-green-900/30 border-green-600/30', title: 'Certificate of Appreciation', desc: 'Received from Unnati Welfare Society (NGO) for active social welfare and digital education contribution.' },
]

export function Achievements() {
  return (
    <section id="achievements" className="py-16 section-border">
      <p className="text-xs font-semibold tracking-widest text-purple-400 uppercase mb-3">Achievements</p>
      <h2 className="font-display font-bold text-3xl mb-8">Honors & recognition</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {achievements.map(a => (
          <div key={a.title} className={`flex gap-4 items-start bg-[#13131a] border ${a.color} rounded-xl p-5`}>
            <div className="text-2xl">{a.icon}</div>
            <div>
              <div className="font-semibold text-sm mb-1">{a.title}</div>
              <div className="text-gray-400 text-sm leading-relaxed">{a.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const leadership = [
  { role: 'Team Lead', org: 'Unnati Welfare Society (NGO)', period: 'Jan 2024 – May 2025', desc: 'Organized 30+ digital education programs for government school students, impacting 1000+ learners. Onboarded and managed 100+ volunteers, increasing engagement by 70%.' },
  { role: 'Secretary — Athletics Club', org: 'IIIT Bhagalpur', period: 'Aug 2024 – Present', desc: 'Led planning and execution of athletics tournaments, overseeing logistics, equipment handling, and track & field events involving 100+ athletes.' },
]

export function Leadership() {
  return (
    <section className="py-16 section-border">
      <p className="text-xs font-semibold tracking-widest text-purple-400 uppercase mb-3">Leadership</p>
      <h2 className="font-display font-bold text-3xl mb-8">Experience</h2>
      <div className="flex flex-col gap-4">
        {leadership.map(l => (
          <div key={l.role} className="card flex flex-wrap justify-between items-start gap-4">
            <div>
              <h3 className="font-semibold text-base mb-1">{l.role}</h3>
              <div className="text-cyan-400 text-sm mb-2">{l.org}</div>
              <div className="text-gray-400 text-sm leading-relaxed">{l.desc}</div>
            </div>
            <span className="text-xs text-gray-500 bg-white/5 border border-white/10 px-3 py-1 rounded-lg whitespace-nowrap flex-shrink-0">{l.period}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section className="py-16 section-border">
      <p className="text-xs font-semibold tracking-widest text-purple-400 uppercase mb-3">Education</p>
      <h2 className="font-display font-bold text-3xl mb-8">Academic background</h2>
      <div className="card flex flex-wrap justify-between items-center gap-4">
        <div>
          <h3 className="font-semibold text-base mb-1">Indian Institute of Information Technology, Bhagalpur</h3>
          <div className="text-gray-400 text-sm">Bachelor of Technology — Electronics and Communication Engineering</div>
          <div className="text-cyan-400 text-sm mt-2">IIIT Bhagalpur, Bihar</div>
        </div>
        <div className="text-right">
          <div className="font-display font-bold text-3xl text-purple-400">2027</div>
          <div className="text-sm text-gray-500 mt-1">CGPA: 7.4</div>
        </div>
      </div>
    </section>
  )
}

const contacts = [
  { icon: '✉', label: 'Email', value: 'satyampriyadarshan62@gmail.com', href: 'mailto:satyampriyadarshan62@gmail.com' },
  { icon: '🐙', label: 'GitHub', value: 'github.com/saty62', href: 'https://github.com/saty62' },
  { icon: '💼', label: 'LinkedIn', value: 'priyadarshan-satyam-bharti', href: 'https://www.linkedin.com/in/priyadarshan-satyam-bharti-2904a228b/' },
  { icon: '📞', label: 'Phone', value: '+91 8676082009', href: 'tel:+918676082009' },
]

export function Contact() {
  return (
    <section id="contact" className="py-16 section-border">
      <p className="text-xs font-semibold tracking-widest text-purple-400 uppercase mb-3">Contact</p>
      <h2 className="font-display font-bold text-3xl mb-8">Let's connect</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {contacts.map(c => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith('http') ? '_blank' : undefined}
            rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="bg-[#13131a] border border-white/10 rounded-xl p-5 text-center hover:border-cyan-400 transition block no-underline"
          >
            <div className="text-2xl mb-2">{c.icon}</div>
            <div className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-1">{c.label}</div>
            <div className="text-cyan-400 text-xs break-all">{c.value}</div>
          </a>
        ))}
      </div>
    </section>
  )
}
