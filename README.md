# axiom.rip

A minimal digital identity for **ax** — axiom. The homepage is a single, centred typographic wordmark that reveals and retracts `iom` while keeping `ax` anchored.

## Active scope

- One restrained, responsive homepage.
- Native CSS animation with a static `prefers-reduced-motion` presentation.
- No homepage navigation, CMS, backend, database, analytics or third-party scripts.

The repository currently retains optional Markdown publishing files from earlier work. They are not linked from the homepage and are outside this implementation phase; no additional publishing features are planned here.

## Stack

Astro static output, native CSS, Node.js 24 and GitHub Pages via GitHub Actions.

## Deployment

The latest verified GitHub Pages deployment is [run #40](https://github.com/axaaaxxx/axiom.rip/actions/runs/46625684825), which successfully built and deployed commit `32b3481` on 1 December 2026. Its published project URL is:

https://axaaaxxx.github.io/axiom.rip/

The custom domain `axiom.rip` is not yet verified as connected: the deployment reports the GitHub Pages project URL and the repository has no `CNAME` file. The current Astro base path is therefore retained for the GitHub Pages project site.

Cloudflare Pages remains the preferred alternative if the owner can authorize the Cloudflare account, GitHub repository integration and domain zone. Those account and DNS permissions are not available in this project session, so no Cloudflare project or DNS records have been created. Until that authorization is available, GitHub Pages remains the working deployment.

See [architecture](docs/architecture.md), [design](docs/design.md), [roadmap](docs/roadmap.md) and [security](docs/security.md).

## Local development

```sh
npm install
npm run dev
npm run build
```

## License

Repository software is MIT licensed. Written content and original materials are not separately licensed for reuse unless stated.
