import type { Metadata } from 'next'
import { Space_Grotesk, Syne } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-body' })
const syne = Syne({ subsets: ['latin'], variable: '--font-display' })

export const metadata: Metadata = {
  title: 'Priyadarshan Satyam Bharti – Full Stack Developer',
  description:
    'B.Tech ECE student at IIIT Bhagalpur. Full Stack Developer & AI enthusiast building real-world web apps with React, Next.js, Node.js, and AI integration.',
  keywords: ['Full Stack Developer', 'React', 'Next.js', 'Node.js', 'IIIT Bhagalpur', 'SDE', 'AI'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${syne.variable}`}>
      <body>{children}</body>
    </html>
  )
}
