# Mercy Ojogo: portfolio

The source for [mercyojogo.vercel.app](https://mercyojogo.vercel.app/), built with React, TypeScript, Vite and Tailwind CSS, and deployed on Vercel.

## Run it

```bash
npm install
npm run dev      # local server
npm run build    # type-check and production build
npm run lint
```

## Where to change things

| What | Where |
| --- | --- |
| Projects, achievements, experience, tools, proof figures, links | `src/components/Database.tsx` |
| Hero text | `src/components/Hero.tsx` |
| About, education, contact, footer | `src/App.tsx` |
| Title, share text, search data, no-JavaScript fallback | `index.html` |
| Resume | `public/mercy-ojogo-resume.pdf` |
| Share image (1200×630) | `public/og-image.jpg` |
| Screenshots and logos | `public/work/` |
| Security headers | `vercel.json` |

When content changes, update the fallback in `index.html` and the date in `public/sitemap.xml` too. The resume is public, so check it for private details before replacing it.
