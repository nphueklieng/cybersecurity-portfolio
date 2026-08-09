# Cybersecurity Portfolio — Niva Phueklieng

Recruiter-focused portfolio for **Duangchanok (Niva) Phueklieng**, highlighting security-minded software engineering: AI agent control planes, capability clearing, secure full-stack systems, and CS foundations.

**Live site:** https://nphueklieng.github.io/cybersecurity-portfolio/

## Overview

- Dark, minimal, accessible UI (no neon “hacker” clichés)
- Data-driven content in `src/data/`
- Featured projects with problem / solution / contribution / security concepts
- Resume download, GitHub, LinkedIn, and contact CTAs
- Static deploy to GitHub Pages via GitHub Actions

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Routing | React Router |
| Styling | Tailwind CSS v4 |
| Build | Vite |
| Hosting | GitHub Pages |
| CI/CD | GitHub Actions |

## Local development

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

```bash
npm run lint    # TypeScript checks
npm run build   # Production build → dist/
npm run preview # Preview production build
```

Production builds use the base path `/cybersecurity-portfolio/` (GitHub Pages project site). Local `npm run dev` uses `/`.

## Deployment

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. `npm ci` → typecheck → `vite build`
2. Copy `index.html` → `404.html` (SPA deep-link support)
3. Deploy the `dist/` artifact to GitHub Pages

One-time repo setup (already applied when this repo was created, re-check if needed):

1. **Settings → Pages → Source:** GitHub Actions
2. Ensure the workflow has permission to deploy Pages

## Customization

Edit centralized data files—prefer these over hardcoding in components:

| File | Contents |
| --- | --- |
| `src/data/profile.ts` | Name, title, bio, links, education |
| `src/data/projects.ts` | Project write-ups |
| `src/data/skills.ts` | Skill groups |
| `src/data/experience.ts` | Experience & awards |
| `public/resume.pdf` | Resume download |

Update Open Graph / SEO tags in `index.html` if the site URL or title changes.

## Project structure

```
├── .github/workflows/deploy.yml
├── public/                 # Static assets (resume, favicon, robots, sitemap)
├── src/
│   ├── components/         # Layout, nav, cards
│   ├── data/               # Profile, projects, skills, experience
│   ├── lib/                # Helpers (asset URLs)
│   ├── pages/              # Route screens
│   ├── styles/index.css    # Design tokens + Tailwind
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── vite.config.ts
└── package.json
```

## Content integrity

Project descriptions are derived from repository READMEs/docs and `resume-2025.pdf`. Private repositories are labeled **available on request** rather than linked as public source. Metrics appear only when already stated in those sources.

## License

Personal portfolio content © Duangchanok Phueklieng. Source code for this site may be reused with attribution.
