# Portfolio

A React + TypeScript + Tailwind portfolio, built with Vite.

## Run locally

```bash
npm install
npm run dev
```

## Edit your content

Everything text-based — your name, role, bio, skills, projects, stats, links — lives in one file:

```
src/content.ts
```

Change the values there and the whole site updates. No need to touch the component files
unless you want to change layout or styling.

To swap your photo, replace `public/profile.png` with your own image (keep the same filename,
or update the `photo` path in `src/content.ts`).

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output directory `dist` — Vercel sets these automatically.
4. Click **Deploy**.

Or from the CLI:

```bash
npm i -g vercel
vercel
```

## Structure

```
src/
  content.ts          ← all editable copy/data
  App.tsx              ← page assembly
  components/
    Nav.tsx
    Hero.tsx
    WhatIDo.tsx
    Skyline.tsx         ← the skills "skyline" visualization
    Work.tsx
    Teaching.tsx
    Contact.tsx
  hooks/
    useInView.ts
public/
  profile.png           ← your photo
```
# my-work-site
