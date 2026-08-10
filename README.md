# Duangchanok Phueklieng Portfolio

Personal site for **Duangchanok Phueklieng** (UC Irvine CS).

**Live:** https://nphueklieng.github.io/cybersecurity-portfolio/

## Stack

React, TypeScript, Vite, Tailwind CSS v4, React Router, GitHub Pages

## Develop

```bash
npm install
npm run dev
npm run lint
npm run build
npm run resume
```

Production builds use base path `/cybersecurity-portfolio/`.

## Customize

| File | Contents |
| --- | --- |
| `src/data/profile.ts` | Name, bio, links |
| `src/data/projects.ts` | Project write-ups |
| `src/data/skills.ts` | Skills |
| `src/data/experience.ts` | Experience & awards |
| `public/resume.pdf` | Resume (`npm run resume`) |

Push to `main` deploys via GitHub Actions.
