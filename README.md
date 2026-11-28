# Justin Toomey

A personal site: essays, a record of websites, and a short résumé layout. It is a static [Astro](https://astro.build) project. Posts are Markdown.

The essays, project cards, and résumé lines in the repo are **samples**. They are labeled on the site. They are not a biography, a client list, or an employment history. Replace them before treating the site as a record.

`site` in `astro.config.mjs` is `https://example.com`. Change it to the real origin before publishing. RSS, the sitemap, and canonical URLs use that value.

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run verify   # typecheck, production build, and HTML checks
npm run preview  # serve dist/ after a build
```

## Pages

- `/` — who the site is for, recent writing, featured sites
- `/blog/` — essay index
- `/blog/<slug>/` — one essay
- `/work/` — project cards
- `/about/` — short bio note and a sample résumé
- `/rss.xml` — feed of posts

## Add a post

Create `src/content/blog/your-slug.md`:

```md
---
title: The title
description: One sentence for the index, the feed, and the meta description.
pubDate: 2026-11-27
sample: false
---

The essay, in Markdown.
```

`sample` defaults to `true`, so a new file stays labeled as a sample until you set `sample: false`. Set `draft: true` to keep a post out of production builds. Drafts still render in `npm run dev`.

The index and the home page list posts by `pubDate`, newest first. The slug in the URL is the filename without `.md`.

## Replace the samples

- Projects live in `src/data/work.ts`. Every entry is a placeholder. Edit the copy, or delete the entry. Do not leave an invented premise up as if it were a client.
- Résumé lines and the skill list live in `src/data/resume.ts`. Replace every string. None of them are facts.
- The home and about introductions are positioning copy for the empty site. Edit them in `src/pages/index.astro` and `src/pages/about.astro` when you want them to say something truer.
