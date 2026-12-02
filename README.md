# axiom.rip

A minimal digital identity for **ax** — axiom. The homepage is a single, centred typographic wordmark that reveals and retracts `iom` while keeping `ax` anchored.

## Active scope

- One restrained, responsive homepage.
- Native CSS animation with a static `prefers-reduced-motion` presentation.
- No homepage navigation, CMS, backend, database, analytics or third-party scripts.

Optional Markdown publishing files remain in the repository from earlier work. They are not linked from the homepage and are outside this phase; only compatibility maintenance needed to keep the existing static build intact is in scope.

## Stack

Astro static output, native CSS, Node.js 24 and Git-based static hosting.

## Deployment

GitHub Pages is the currently verified deployment. Its workflow sets `GITHUB_PAGES=true`, so Astro builds with the repository subpath `/axiom.rip`. The latest verified deployment is [run #43](https://github.com/axaaaxxx/axiom.rip/actions/runs/46865784671), which built and deployed commit `9d7df77` on 2 December 2026:

https://axaaaxxx.github.io/axiom.rip/

The custom domain `axiom.rip` is not yet verified as connected: the deployment reports the GitHub Pages project URL and the repository has no `CNAME` file.

### Cloudflare Pages (prepared, not connected)

The Astro configuration defaults to the domain root when `GITHUB_PAGES` is unset, so the same static build is ready for Cloudflare Pages. After the owner authorizes Cloudflare's GitHub integration, use:

- Repository: `axaaaxxx/axiom.rip`
- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: repository root
- Node.js version: `24`

Cloudflare account authorization and domain-zone access are still required to create the Pages project and attach `axiom.rip`. No Cloudflare project, API token or DNS records have been created from this session. Until then, GitHub Pages remains the working host.

See [architecture](docs/architecture.md), [design](docs/design.md), [roadmap](docs/roadmap.md) and [security](docs/security.md).

## Local development

```sh
npm install
npm run dev
npm run build
```

## License

Repository software is MIT licensed. Written content and original materials are not separately licensed for reuse unless stated.
