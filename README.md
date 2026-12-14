# Portfolio

My personal portfolio site, built to support my search for a **9–12 week software-development or DevOps internship abroad (June – September 2027)** as part of the DevOps engineering programme at Polytech Montpellier.

**Live site:** https://c-r-lewis.github.io

It's a single, static page. Everything is rendered at build time, so the browser gets plain HTML and CSS plus a few very small scripts. It has no tracking and makes no requests to other sites, and fonts and icons are served from the site itself.

---

## Tech stack

- **[Astro](https://astro.build)**: static site generator. One page component, no client-side framework.
- **TypeScript** for the content file and the small page scripts.
- **Plain CSS** with custom properties and `light-dark()` for theming (no CSS framework).
- **[Lucide](https://lucide.dev)** icons via `@lucide/astro`.
- **Fonts:** Schibsted Grotesk (text) and IBM Plex Mono (dates, stack lists, the ticket), self-hosted via Fontsource.
- **pnpm** for packages, and a **GitHub Actions** workflow that deploys to **GitHub Pages**.

## Project structure

```
.
├── src/
│   ├── data/content.ts         ← all the text on the site (start here)
│   ├── components/
│   │   ├── Page.astro          ← page layout plus small scripts (ticket board, theme toggle, menu)
│   │   └── Brand.astro         ← GitHub / LinkedIn icons
│   ├── pages/index.astro       ← the route; just renders <Page />
│   └── styles/site.css         ← all styles; colour variables at the top
├── public/                     ← favicons, copied as-is
├── .github/workflows/
│   └── deploy.yml              ← builds and publishes to GitHub Pages
├── astro.config.mjs            ← site URL and base path
└── package.json
```

## Running it locally

Requires Node 22+ and pnpm (the version is pinned in `package.json`).

```sh
pnpm install
pnpm dev        # dev server with hot reload at http://localhost:4321
pnpm build      # production build into dist/
pnpm preview    # serve the built dist/ locally
```

## Deployment

The site is published to **GitHub Pages** by `.github/workflows/deploy.yml`. On every push to `main`, it installs dependencies with pnpm, runs `pnpm build`, and publishes the `dist/` folder. It can also be run by hand from the **Actions** tab.

## Accessibility and performance

- Semantic HTML, a visible focus style, and buttons with screen-reader labels; the theme toggle reports its state.
- All motion (ticket board, hover effects, smooth scrolling) is turned off for visitors with *reduce motion* enabled.
- The chosen theme is applied before the page paints, so there's no flash of the wrong theme.
- No images apart from the favicons, no external requests, and only a few kilobytes of JavaScript.

## Credits

- Icons: [Lucide](https://lucide.dev) (ISC licence)
- Fonts: [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk) and [IBM Plex Mono](https://github.com/IBM/plex) (SIL Open Font License)
