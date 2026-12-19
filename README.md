# zaintariqs.com

My life, written one block at a time. Built with [Astro](https://astro.build) and published to GitHub Pages on every push to `main`.

## Editing

- **Chapters (blocks):** one Markdown file each in `src/content/blocks/`. The top section (frontmatter) holds the block's height, year, timestamp, location, title, one-line summary and lesson. Everything below it is the full story shown on the block's own page. To add a new block, copy a file and give it the next `height`.
- **Mempool, terminal lines, links and contact email:** `src/data/site.ts`. The contact form stays hidden until `email` is set.
- **Portrait:** put `portrait.jpg` in `public/` and follow the note in `src/pages/index.astro`.
- **Look and feel:** `src/styles/global.css`.

## Running it locally

```
npm install
npm run dev
```

## Custom domain

The site is set up for zaintariqs.com (see `public/CNAME` and `site` in `astro.config.mjs`). The domain itself is configured under Settings → Pages → Custom domain.
