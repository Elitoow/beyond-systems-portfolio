# Beyond Systems — Portfolio Release 1.0

Elito Pavi’s professional portfolio, deployed on free GitHub Pages at https://elitoow.github.io/beyond-systems-portfolio/. This static site contains the case studies, résumé pages and four sanitized V2.0 PDF profiles.

## Local preview

Run `python -m http.server 4173` from the site root, then open `http://127.0.0.1:4173/`. Project detail pages load `projects.json`, so use a local static server rather than opening files directly.

## Hosting

GitHub Pages serves the root of the `main` branch over HTTPS. No build command or paid service is used. The same static output can be deployed to Cloudflare Pages with an empty build command and the public folder as output. No custom domain is configured.

## Scope

- No backend, analytics, or build step.
- Four public PDF profiles only; Word documents are not distributed.
- The phone number is omitted from the public site and PDFs.
- Project screenshots and third-party project assets remain omitted pending item-level rights clearance.
- Private review reports, source projects, firmware and rights-pending materials are not included.
