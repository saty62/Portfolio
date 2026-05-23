# Priyadarshan Satyam Bharti — Portfolio

> Built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Add your photo

Place your profile photo at:
```
public/photo.jpg
```

## Deploy to Vercel (Free)

1. Push this folder to a new GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Vercel auto-detects Next.js — just click **Deploy**
4. Your portfolio will be live at `yourname.vercel.app`

## Customize

- **Links / contact info** — edit `components/sections.tsx`
- **Projects** — edit the `projects` array in `components/Projects.tsx`
- **Skills** — edit `skillGroups` in `components/sections.tsx`
- **Color accent** — change `--accent1` / `--accent2` in `app/globals.css`
- **Photo** — replace `public/photo.jpg`

## Structure

```
app/
  layout.tsx      # fonts, metadata
  page.tsx        # main page
  globals.css     # global styles
components/
  Nav.tsx         # navigation bar
  Hero.tsx        # hero / intro section
  Projects.tsx    # projects list
  sections.tsx    # About, Skills, Achievements, Leadership, Education, Contact
public/
  photo.jpg       # your profile photo ← put it here
```

## Add to your CV

Once deployed, add this to your CV header:

```
yourname.vercel.app
```
