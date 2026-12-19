# resume-3d

An interactive 3D resume built with **Three.js** and **TypeScript** — a dark neon space with a glowing wireframe core that reacts to your mouse and rotates as you scroll, over glassmorphic cards that tilt in 3D.

> A second, experimental take on my resume. My main portfolio lives at [anand-portfolio-cyan.vercel.app](https://anand-portfolio-cyan.vercel.app).

## Highlights

- **Live WebGL background** — a wireframe icosahedron core, an orbiting point shell and a 1,400-point starfield, with mouse parallax and scroll-driven camera travel (Three.js).
- **3D tilt cards** — each experience and project card tilts toward the cursor with a moving glow.
- **Typing headline**, scroll-reveal sections, gradient display type.
- **Fast & light** — single page, Vite build, no UI framework.
- **Accessible** — honours `prefers-reduced-motion` and works down to phone width.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview
```

## Edit the content

All resume content (profile, experience, projects, skills) lives in [`src/data.ts`](src/data.ts). Edit that one file; the page rebuilds itself from it.

## Structure

```
index.html
src/
  main.ts    Three.js scene + interactions (typing, tilt, scroll reveal)
  ui.ts      builds the DOM from data.ts
  data.ts    resume content
  style.css  glassmorphism + neon theme
```

## Stack

Three.js · TypeScript · Vite
