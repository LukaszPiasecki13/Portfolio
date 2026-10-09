# Łukasz Piasecki – Portfolio

Personal portfolio built with React 19, Vite and Material UI, deployed on Vercel:
https://lukasz-portfolio.vercel.app

## Develop

```bash
npm install
npm run dev      # local dev server
npm run lint     # ESLint
npm run build    # production build
```

## Updating content

All text content (profile, experience, projects, skills, certificates, education) lives in
[src/data/profile.js](src/data/profile.js); components only render it. After changing the CV,
update that file and replace the PDF in `public/pdfs/` (the path is `profile.cvUrl`).

`vercel.json` rewrites unknown paths to `index.html` so client-side routes such as
`/projectapaulo` work on refresh.

`public/robots.txt` and `public/sitemap.xml` are static; add new routes to the sitemap. Skills are split into
`primarySkills` (core stack) and `skillGroups` ("also worked with") in `profile.js`.
