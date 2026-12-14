# Public portfolio package

This folder is the complete static site intended for deployment after owner approval. It contains the site HTML, CSS, JavaScript, project case-study data, and four sanitized PDF résumé profiles from V2.0.

## Local preview

From this folder, run `python -m http.server 4173` and open `http://127.0.0.1:4173/`. Project detail pages load `projects.json`, so use a local HTTP server rather than opening files directly.

## Free deployment

### GitHub Pages

After approval, copy the *contents* of this `public/` folder to the root of a dedicated public repository, or into `/docs`, then select the matching branch and folder under **Settings → Pages**. No build command is needed.

### Cloudflare Pages

After approval, connect the sanitized public repository or upload this `public/` folder as a static site. Leave the build command empty and use the folder itself as the output. No framework preset is required.

Preview the generated address and check résumé links before making a custom domain change. This package has not been uploaded or published.

## Scope

- No backend, analytics, or build step.
- Four public PDF profiles only; no Word documents.
- The phone number is omitted from the public site and PDFs.
- Project screenshots and third-party project assets are omitted pending item-level rights clearance.
- Do not deploy the sibling `private-review/` folder. It contains internal reports and CV review captures.
