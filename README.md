# Shravan Revanna — Developer Portfolio

**A fast, single-page React portfolio that ships itself: push to `main` and it goes live on GitHub Pages in about a minute.**

Live: **[shravanrevanna.me/shravan-developer-portfolio](http://shravanrevanna.me/shravan-developer-portfolio/)**

## What it does

One scrolling page that tells you who I am and what I build:

- **About**: intro, current and past roles, and one-click links to LinkedIn, GitHub, Instagram and Facebook.
- **Skills and Likes**: the stack I work in and what I'm into.
- **Projects**: live links to the things I've shipped: NoteRep, Idea Repo, Keygainer, SecureChoice, a GPA estimator and the CSE students' Telegram club.
- **GitHub summary**: live stats, streaks, top languages and trophies for both of my GitHub accounts, pulled in at view time.
- **Education** and **Contact**, with a sticky header and a mobile menu.

## Why it's cool

- **Zero-touch deploys.** A GitHub Actions pipeline builds every push to `main` and publishes `dist/` to the `gh-pages` branch.
- **Small and quick.** Vite + React 18 + Tailwind CSS: about 65 kB of gzipped JS, and it builds in under a second.
- **Always current.** The GitHub section renders live stat cards, so the page never goes stale.
- **Guarded.** CI runs lint, a render smoke test and a production build on every push and pull request.

## How it works

```mermaid
flowchart LR
  A[src/components/*.jsx] --> B[App.jsx: one scrolling page]
  B --> C[Vite build to dist/]
  C --> D[GitHub Actions: deploy.yml]
  D --> E[gh-pages branch]
  E --> F[GitHub Pages: shravanrevanna.me]
  G[github-readme-stats and trophy APIs] -. live images .-> B
```

Each section is its own component in `src/components/` (`AboutNew`, `Skills`, `Likes`, `Projects`, `GithubSummary`, `Education`, `Contact`), and `App.jsx` stacks them under a shared `Header` and `Footer`. Tailwind styles everything, and `dark:` variants follow the visitor's OS theme.

## Quickstart

```bash
git clone https://github.com/myselfshravan/shravan-developer-portfolio.git
cd shravan-developer-portfolio
npm ci
npm run dev        # http://localhost:5173/shravan-developer-portfolio/
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run lint` | ESLint, zero warnings allowed |
| `npm test` | Vitest smoke test: renders the whole page and checks every nav target exists |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |

To make it yours, edit the components in `src/components/` and change `base` in `vite.config.js` to your repo name.

## Tech stack

React 18 · Vite 5 · Tailwind CSS 3 · Headless UI · Heroicons and React Icons · Vitest · ESLint · GitHub Actions · GitHub Pages

## License

[MIT](LICENSE)
