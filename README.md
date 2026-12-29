# Portfolio

James Victor's personal site. Next.js, TypeScript and Tailwind CSS. Every page is prerendered: there is no database, CMS or API.

## Run it

```bash
nvm use
npm install
npm run dev
```

| Command          | What it does                     |
| ---------------- | -------------------------------- |
| `npm run dev`    | Start the local server           |
| `npm run check`  | Check formatting, lint and types |
| `npm run format` | Format every file                |
| `npm run build`  | Production build                 |
| `npm start`      | Serve the production build       |

## Where things live

```text
src/
  app/                 Routes, metadata, sitemap, share image
    globals.css        Design tokens (colours, font)
    page.tsx           Home
    work/[slug]/       Case study page
  components/          Shared UI
  content/
    site.ts            Name, headline, intro, links
    projects.ts        Projects and case studies
public/work/           Project screenshots
```

Copy lives in `content`, layout lives in `app` and `components`. Changing words should never mean editing a component.

## Add a project

1. Put the screenshot in `public/work/`.
2. Add an entry to `src/content/projects.ts`.

The home page, case study page and sitemap update from that entry.

## Keep it simple

- Components are server components. Add `"use client"` only to the small piece that needs interaction.
- Create a new folder or helper when a second place needs it, not before.
- If case studies need images or code between paragraphs, move them to MDX then.

## Before you deploy

- Search for `TODO` in `src/content` and fill in each one.
- Set the real domain and email in `src/content/site.ts`.
- On Vercel, import the repo. No settings or environment variables are needed.
