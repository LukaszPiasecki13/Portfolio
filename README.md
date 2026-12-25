# Łukasz Piasecki, portfolio

Personal site with case studies, experience and contact details: https://lukasz-portfolio.vercel.app

React 19 and Vite, prerendered to static HTML and hosted on Vercel.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run lint     # ESLint
npm run build    # static pages in dist/
npm test         # checks dist/: metadata, links, anchors, images
```

CI runs lint, build and tests on every pull request.

## How it works

`npm run build` creates the client bundle, a server bundle, and then
[scripts/prerender.js](scripts/prerender.js) renders every page from
[src/pages.jsx](src/pages.jsx) to its own HTML file. The script also writes `404.html`,
`sitemap.xml` and `robots.txt`. In the browser React takes over the ready HTML, which is needed only
for the mobile menu, the contact form and analytics.

## Updating content

| What | Where |
|---|---|
| Home page text, experience, skills, certificates | [src/data/profile.js](src/data/profile.js) |
| Case studies (each entry becomes a page) | [src/data/caseStudies.js](src/data/caseStudies.js) |
| Site address, after moving to another domain | `siteUrl` in `src/data/profile.js` |
| CV | replace the file in `public/pdfs/` and check `profile.cvUrl` |
| Link preview image, 1200 by 630 | `public/images/og.png` |
| Colours and layout | [src/styles.css](src/styles.css) |
| Security headers, caching, redirects | [vercel.json](vercel.json) |

Keep `profile.js` in line with the CV PDF. The contact form uses EmailJS, and its field names are the
variables of the EmailJS template.

The Content Security Policy in `vercel.json` allows only the services the site uses now, so a new
external script, font or API has to be added there too.
