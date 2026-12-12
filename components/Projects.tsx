'use client'

import { useState } from 'react'

const projects = [
  {
    name: 'Respiratory Sound Classifier', area: 'Applied AI', type: 'ECE minor project',
    repo: 'Health-Detection', stack: ['Python', 'FastAPI', 'React'],
    summary: 'Can a five-second lung recording distinguish healthy, asthma and COPD samples? This minor project connects signal processing, model evaluation and a web interface.',
    steps: ['Audio', 'Fourier features', 'Classifier'],
    detail: 'The pipeline resamples recordings to 4 kHz and splits them into five-second windows. It extracts statistics from frequency bands and compares SVM, k-nearest neighbours and random forest models. Grouping clips by recording or patient during evaluation helps prevent the same source appearing on both sides of a split.',
  },
  {
    name: 'AI Helper', area: 'Applied AI', type: 'Agentic college assistant',
    repo: 'AI-Helper', stack: ['LangGraph', 'FAISS', 'Groq', 'Streamlit'],
    summary: 'Students can ask a question in plain English. A routing step decides whether to search the academic handbook, look up the fee schedule or answer a general question.',
    steps: ['Question', 'Route', 'Retrieve & answer'],
    detail: 'LangGraph selects the workflow. For a document question, FAISS retrieves the three most relevant passages from the selected PDF using sentence embeddings. The answer step sends those passages and the student’s programme to a Groq-hosted model.',
  },
  {
    name: 'AI PR Review Generator', area: 'Developer tools', type: 'Event-driven backend',
    repo: 'PR-BOT-REVIEW', stack: ['Node.js', 'Redis', 'BullMQ', 'Docker'],
    summary: 'A GitHub pull request triggers a background review. The worker analyses the code changes and posts feedback back to the pull request.',
    steps: ['Webhook', 'Job queue', 'Review'],
    detail: 'The webhook handler hands work to a Redis-backed BullMQ queue so it can acknowledge GitHub before model inference finishes. Workers process the diff asynchronously and retry failed jobs.',
  },
  {
    name: 'AI-Powered Code Editor', area: 'Developer tools', type: 'Browser-based IDE',
    repo: 'AI-Powered-Code-Editor', stack: ['Next.js', 'Monaco', 'WebContainers', 'Ollama'],
    summary: 'An in-browser workspace for editing multiple files, running a project and previewing the result alongside the code.',
    steps: ['Edit', 'Run', 'Preview'],
    detail: 'Monaco handles editing while WebContainers run the project inside the browser. A file explorer and starter templates support multi-file projects, and an Ollama integration provides coding assistance.',
  },
]

const routes = [
  { label: 'Attendance', question: 'What is the minimum attendance requirement?', path: 'Academic handbook → retrieve three passages → generate answer' },
  { label: 'Late fees', question: 'Is there a charge for paying fees late?', path: 'Fee schedule → retrieve three passages → generate answer' },
  { label: 'Greeting', question: 'Hi, what can you help me with?', path: 'General conversation → generate answer directly' },
]

function RoutingExample() {
  const [choice, setChoice] = useState(0)
  return (
    <div className="my-4 rounded-lg border border-white/10 bg-black/20 p-4">
      <h4 className="text-sm font-semibold">Explore an example route</h4>
      <div role="group" aria-label="Sample questions" className="flex flex-wrap gap-2 my-3">
        {routes.map((route, i) => (
          <button className="project-filter" aria-pressed={i === choice} key={route.label} onClick={() => setChoice(i)}>{route.label}</button>
        ))}
      </div>
      <div aria-live="polite" className="text-sm">
        <p>{routes[choice].question}</p>
        <p className="mt-1 text-cyan-300">{routes[choice].path}</p>
      </div>
    </div>
  )
}

export default function Projects() {
  const [area, setArea] = useState('All projects')
  const visible = projects.filter(p => area === 'All projects' || p.area === area)
  return (
    <section id="projects" className="py-16 section-border">
      <h2 className="font-display font-bold text-4xl mb-6">Selected projects</h2>
      <div className="flex gap-2 flex-wrap mb-6" role="group" aria-label="Filter projects">
        {['All projects', 'Applied AI', 'Developer tools'].map(label => (
          <button key={label} aria-pressed={area === label} className="project-filter" onClick={() => setArea(label)}>{label}</button>
        ))}
      </div>
      <span role="status" className="sr-only">{visible.length} projects shown</span>
      <div className="grid md:grid-cols-2 gap-5">
        {visible.map(p => (
          <article key={p.repo} className="project-card">
            <p className="project-type">{p.type}</p>
            <h3 className="font-display text-2xl font-bold mt-2 mb-3">{p.name}</h3>
            <p className="text-gray-300 leading-relaxed text-sm">{p.summary}</p>
            <ol className="flow" aria-label="Project workflow">{p.steps.map(step => <li key={step}>{step}</li>)}</ol>
            <div className="flex gap-2 flex-wrap mb-5">{p.stack.map(s => <span className="skill-tag" key={s}>{s}</span>)}</div>
            <details className="case-details"><summary>Implementation notes</summary><p>{p.detail}</p>{p.repo === 'AI-Helper' && <RoutingExample />}</details>
            <div className="flex gap-5 mt-auto pt-5 text-sm font-semibold text-cyan-300">
              <a href={'https://github.com/saty62/' + p.repo} aria-label={'View source for ' + p.name}>View source ↗</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
