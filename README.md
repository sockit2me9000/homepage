# Justin Toomey

A personal site: an index, a stream of essays and linked blurbs, and a catalog of named work. It is a static [Astro](https://astro.build) project. Posts are Markdown.

The essays and link blurbs in the repo are **samples**. They are labeled on the site. Draftable, Forking Paths, and FlightSafety are the named entries. The record does not invent other employers, titles, or dates.

GitHub Pages publishes the built site at `https://sockit2me9000.github.io/homepage/`. `site` and `base` in `astro.config.mjs` match that address. RSS, the sitemap, and canonical URLs use them. Pushes to `main` run `.github/workflows/pages.yml`. In the repository settings, Pages has to use **GitHub Actions** as the source. A `.nojekyll` file sits at the repo root and in the published output so Pages does not run Jekyll on the Astro source.

## Commands

```bash
npm install
npm run dev      # http://localhost:4321/homepage/
npm run verify   # typecheck, production build, and HTML checks
npm run preview  # serve dist/ after a build
```

## Pages

- `/` — a short bio, then Builds and The Stream
- `/blog/` — the stream: essays and linked blurbs
- `/blog/<slug>/` — one essay, or the permalink for a linked blurb
- `/work/` — draftable.fun, forkingpaths.net, and FlightSafety
- `/about/` — how to read the catalog. Not an employment history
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

A linked blurb, the kind that leaves the site from the stream:

```md
---
title: The title of the thing you are pointing at
description: One sentence. This is the blurb.
pubDate: 2026-11-27
sample: false
kind: link
link: https://example.com/the-piece
---

The same sentence, or a slightly longer one. The stream title goes to `link`. This page is the permalink.
```

`sample` defaults to `true`, so a new file stays labeled as a sample until you set `sample: false`. `kind` defaults to `essay`. Set `draft: true` to keep a post out of production builds. Drafts still render in `npm run dev`.

The stream and the home page list posts by `pubDate`, newest first. The slug in the URL is the filename without `.md`.

## The named work

Builds live in `src/data/builds.ts`: draftable.fun, forkingpaths.net, and FlightSafety. Do not add an employer, a title, or a date that is not meant to be public on this site.
