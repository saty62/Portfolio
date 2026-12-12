'use client'
import Link from 'next/link'

export default function Nav() {
  return (
    <nav className="flex flex-wrap gap-3 justify-between items-center py-6 border-b border-white/10">
      <div className="font-display font-bold text-lg gradient-text">PSB</div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-400 font-medium">
        {['Projects', 'About', 'Skills', 'Achievements', 'Resume', 'Contact'].map(s => (
          <Link key={s} href={`#${s.toLowerCase()}`} className="hover:text-white transition-colors">
            {s}
          </Link>
        ))}
      </div>
    </nav>
  )
}
