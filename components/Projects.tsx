const projects = [
  {
    name: 'AI-Powered Code Editor',
    period: 'Coming Soon',
    github: 'https://github.com/saty62/AI-Powered-Code-Editor',
    live: null,
    desc: 'Full-stack AI-powered online IDE enabling users to write, execute, and manage code directly in the browser — no local setup required.',
    bullets: [
      'Integrated Monaco Editor with syntax highlighting, multi-file support, template selection, playground, and file explorer',
      'WebContainers to run & preview apps entirely in the browser, providing a local-like coding experience',
      'AI-assisted coding modules using Ollama for intelligent coding assistance',
      'Secure auth via NextAuth.js, JWT, Google OAuth, GitHub OAuth + Prisma ORM + MongoDB',
    ],
    stack: ['Next.js', 'TypeScript', 'React.js', 'Tailwind CSS', 'MongoDB', 'Prisma', 'NextAuth.js', 'Monaco Editor', 'WebContainers', 'Ollama'],
  },
  {
    name: 'EV Smart Management System',
    period: 'Jan 2026 – Mar 2026',
    github: 'https://github.com/saty62',
    live: null,
    desc: 'Smart EV management platform for monitoring charging stations, vehicle status, and energy consumption in real time.',
    bullets: [
      'EV charging slot booking, charging history tracking, and battery management',
      'Secure REST APIs integrated with React frontend for seamless data communication',
      'MongoDB for user profiles, vehicle info, charging sessions, and analytics data',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    name: 'Project Management System',
    period: 'Oct 2025 – Dec 2025',
    github: 'https://github.com/saty62',
    live: null,
    desc: 'Scalable RESTful backend with role-based access control for project, task, and team management.',
    bullets: [
      'JWT authentication, refresh tokens, email verification, and password reset',
      'APIs for project, task, subtask, and note management with permission enforcement',
      'Secure file uploads and modular middleware architecture',
    ],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-16 section-border">
      <p className="text-xs font-semibold tracking-widest text-purple-400 uppercase mb-3">Projects</p>
      <h2 className="font-display font-bold text-3xl mb-10">What I've built</h2>
      <div className="flex flex-col gap-6">
        {projects.map(p => (
          <div key={p.name} className="card hover:border-purple-600">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-display font-bold text-xl">{p.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{p.period}</p>
              </div>
              <div className="flex gap-2">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-xs text-cyan-400 hover:border-cyan-400 transition"
                >
                  GitHub
                </a>
                {p.live ? (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-amber-900/30 border border-amber-600/30 px-3 py-1.5 rounded-lg text-xs text-amber-400 hover:border-amber-400 transition"
                  >
                    Live Demo
                  </a>
                ) : (
                  <span className="bg-amber-900/20 border border-amber-600/20 px-3 py-1.5 rounded-lg text-xs text-amber-500">
                    Live Soon
                  </span>
                )}
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">{p.desc}</p>
            <ul className="mb-4 space-y-1">
              {p.bullets.map((b, i) => (
                <li key={i} className="text-gray-400 text-sm pl-4 relative leading-relaxed before:content-['›'] before:absolute before:left-0 before:text-purple-400">
                  {b}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {p.stack.map(t => <span key={t} className="stack-tag">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
