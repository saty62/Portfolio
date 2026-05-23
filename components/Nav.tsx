'use client'
import Link from 'next/link'

export default function Nav() {
  return (
    <nav className="flex justify-between items-center py-6 border-b border-white/10">
      <div className="font-display font-bold text-lg gradient-text">PSB</div>
      <div className="flex gap-6 text-sm text-gray-400 font-medium">
        {['About', 'Skills', 'Projects', 'Achievements', 'Contact'].map(s => (
          <Link key={s} href={`#${s.toLowerCase()}`} className="hover:text-white transition-colors">
            {s}
          </Link>
        ))}
      </div>
    </nav>
  )
}
