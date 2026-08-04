const projects = [
  {
    name: 'AI-Powered Code Editor',
    period: 'apr-2026 – May 2026',
    github: 'https://github.com/saty62/AI-Powered-Code-Editor',
    live: 'https://pr-bot-review.vercel.app/',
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
  name: 'AI PR Review Generator',
  period: 'Jun 2026 – July 2026',
  github: 'https://github.com/saty62/PR-BOT-REVIEW',
  live: 'https://pr-bot-review.vercel.app/',
  desc: 'Production-grade AI-powered backend system that automatically reviews GitHub Pull Requests using an event-driven architecture and posts intelligent code review feedback.',
  bullets: [
    'Integrated GitHub Webhooks with BullMQ and Redis to process pull request review jobs asynchronously',
    'Built scalable background workers using Node.js and Gemini AI to analyze code changes and generate automated review comments',
    'Designed a fault-tolerant queue-based architecture with Docker for reliable, scalable, and production-ready backend deployment',
  ],
  stack: [
    'Node.js',
    'Express.js',
    'BullMQ',
    'Redis',
    'Google Gemini API',
    'GitHub Webhooks',
    'Docker'
  ],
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
