# فيصل الحربي — موقع شخصي | Personal Website

**أول قالب موقع شخصي مفتوح المصدر باللغة العربية مبني على Next.js**

Live: [**faisals.dev**](https://faisals.dev)

## About this project & AI

This project was started and built **without AI**. Every commit up to and including
[`f8cd063`](../../commit/f8cd063) on **November 8, 2026** was written by hand, with no AI assistance.

After that commit, AI-assisted development was merged into the project. Commits after November 8, 2026 may include AI-written code.

## Tech Stack

- **Framework:** Next.js 16 (App Router, statically generated)
- **Styling:** Tailwind CSS 4
- **Animations:** Motion
- **Content:** Markdown + Velite (type-safe content with a Zod schema)
- **Font:** IBM Plex Sans Arabic

## Features

- **Markdown blog:** categories, reading time, table of contents, related articles and share links.
- **Arabic-first:** full right-to-left support.
- **Static & SEO-friendly:** every page is prerendered.
- **Responsive, dark design.**

## Getting Started

Development uses [Bun](https://bun.sh) as the package manager and runtime:

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

Production uses Node and npm, installing from `package-lock.json`:

```bash
npm ci
npm run build
npm start
```

`bun.lock` is git-ignored so production always installs with npm. When you add or update a dependency with Bun, sync the npm lockfile too:

```bash
npm install --package-lock-only
```

## Project Structure

- `app/` — routes and pages
- `components/` — shared UI components
- `content/blogs/` — blog posts in Markdown
- `velite.config.js` — content schema and Markdown processing
