# Lakkitha Sri J A — Software Engineering Portfolio

A single-page editorial portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Quick Start

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run typecheck
npm run build
npm run preview
```

## Customize Before Deploying

All content, links, and optional image paths live in [`src/data/portfolio.ts`](src/data/portfolio.ts):

1. **Email address**: Update `SITE_CONFIG.email` with your direct email address.
2. **GraphFraud-X Live Demo URL**: Update `liveDemoUrl` with your exact Render deployment URL.
3. **Portrait / Illustration**: Place an image inside `public/` (e.g. `public/portrait.jpg`) and set `SITE_CONFIG.portraitUrl = '/portrait.jpg'`.

## Deploying

This project is ready for zero-config deployment on **Vercel**, **Netlify**, **Cloudflare Pages**, or **Render Static Sites** (`npm run build`, output directory `dist`).
