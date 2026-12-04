# Vineet Yadav — Portfolio

A responsive Next.js / TypeScript portfolio with four project case studies, theme persistence, category filtering and original CSS/SVG concept illustrations. No paid services, API keys or database needed.

## Run locally
Install Node.js 20 or later. In the extracted folder:

```sh
npm install
npm run dev
```
Open http://localhost:3000. For production run `npm run build` and `npm start`. Run `npm run typecheck` for TypeScript validation.

## Deploy
Push this folder to a new GitHub repository and import it into Vercel. Select Next.js and the free Hobby plan. Set SITE_URL to the deployed origin (without trailing slash) for sitemap generation, then redeploy.

## Customize
Edit `lib/data.ts` for project descriptions, links and skills. Home layout and personal introduction are in `components/site.tsx`. Colors and responsive styles are in `app/globals.css`. The project visuals in `components/visual.tsx` are original illustrative concepts, not screenshots or real metrics. Replace them with actual sanitized screenshots using Next Image when available. Do not publish student data or private face images. Add a real résumé to public/resume.pdf and a link to it in the hero only when ready. Email and education details are omitted because they were not supplied. Project claims and URLs are based on supplied context and should be checked before publishing.

## Implementation notes
Uses custom CSS and CSS animations instead of Tailwind and Framer Motion to keep the dependency count low. Includes no contact form or live GitHub stats to avoid unreliable external dependencies. No screenshot lightbox until real screenshots are supplied. Architecture diagrams are conceptual.
