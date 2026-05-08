# Muhammad Saleem | Full Stack Developer

A premium dark-mode interactive portfolio website for Muhammad Saleem (Full Stack Developer). Includes bento-grid layout, glassmorphism, neon accents, custom cursor, magnetic hover, smooth scrolling (Lenis), Framer Motion animations, projects showcase (links provided), experience timeline, skills, and contact/social links.

## Tech Stack

- **Vite + React 19 + TypeScript**
- **Tailwind CSS v4** + Radix UI primitives
- **Framer Motion** + **Lenis** (smooth scroll)
- **wouter** (hash routing)

## Local Development

```bash
npm install
npm run dev
```

Build & preview production bundle locally:

```bash
npm run build
npm run preview
```

## Deploy to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploy to Vercel

### Option A — Vercel Dashboard (easiest)

1. Go to https://vercel.com/new
2. Import the GitHub repository.
3. Vercel will auto-detect **Vite**. Settings are already in `vercel.json`:
   - **Build Command:** `npm run build`
   - **Install Command:** `npm install`
   - **Output Directory:** `dist`
4. Click **Deploy**.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel            # first deploy (creates project)
vercel --prod     # production deploy
```

## Notes

- Routing is hash-based (`/#/section`) so it works on any static host.
- Node `>=20` is required (declared in `package.json` engines).
- Only `package-lock.json` is used. Do **not** commit `pnpm-lock.yaml` or `yarn.lock`.