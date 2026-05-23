import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['var(--font-body)', 'sans-serif'],
        display: ['var(--font-display)', 'sans-serif'],
      },
      colors: {
        accent1: '#7c3aed',
        accent2: '#06b6d4',
        accent3: '#f59e0b',
        surface: '#13131a',
        surface2: '#1a1a24',
        border: '#2a2a3a',
      },
    },
  },
  plugins: [],
}
export default config
