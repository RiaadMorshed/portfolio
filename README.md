# Portfolio — Md Morshedul Islam

Single-page portfolio, built with Next.js as a static export and deployed to GitHub Pages
(https://riaadmorshed.github.io/portfolio/).

## Update content
All text lives in `content/profile.ts` (summary, highlights, experience, projects, skills, education).
The CV served for download is `public/Md_Morshedul_Islam_CV.pdf`.

## Add project screenshots
1. Put images in `public/projects/<slug>/`, e.g. `public/projects/joriq/dashboard.png`.
2. In `content/profile.ts`, add them to that project's `screenshots`:
   `screenshots: [{ src: "/projects/joriq/dashboard.png", caption: "Campaign dashboard" }]`

Use 16:10 images about 1600px wide. Thumbnails crop from the top; clicking opens the full image.

## Blog
Posts come from the dev.to API (`riaadmorshed`) when the site is built. The deploy workflow rebuilds
every Monday, so new posts show up without a code change. Run the "Deploy to GitHub Pages" workflow
manually to publish one sooner.

## Develop
```
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```
