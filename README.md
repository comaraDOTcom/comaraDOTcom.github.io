# conoromara site

Personal site, built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:4321. The page reloads as you edit.

## Where things live

| To change | Edit |
|---|---|
| An essay | A Markdown file in `src/content/writing/` |
| A short note | A Markdown file in `src/content/notes/` (see the README there) |
| The Work scorecard | `src/data/work.json` |
| Golf rounds | `src/data/rounds.json` |
| Home, About, Now | `src/pages/index.astro`, `about.astro`, `now.astro` |
| Name, links, 1,000-day start date | `src/data/site.ts` |
| Colours and type | `src/styles/global.css` |

Notes, Golf and 1,000 days appear in the menu once they have content.

## Publishing

Pushing to `master` builds the site and deploys it through `.github/workflows/deploy.yml`.
