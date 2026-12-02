# axiom.rip

A minimal digital identity for **ax** — axiom. The homepage is a single, centred typographic wordmark that reveals and retracts `iom` while keeping `ax` anchored.

## Active scope

- One restrained, responsive homepage.
- Native CSS animation with a static `prefers-reduced-motion` presentation.
- No homepage navigation, CMS, backend, database, analytics or third-party scripts.

Optional Markdown publishing files remain in the repository from earlier work. They are not linked from the homepage and are outside this phase; only compatibility maintenance needed to keep the existing static build intact is in scope.

## Stack

Astro 7 static output, native CSS, Node.js 24 and Git-based static hosting.

## Deployment

GitHub Pages is the currently verified deployment. Its workflow sets `GITHUB_PAGES=true`, so Astro builds with the repository subpath `/axiom.rip`. The homepage implementation and automated quality checks passed in [run #53](https://github.com/axaaaxxx/axiom.rip/actions/runs/46869569402), which built and deployed commit `d5b3f22` on 2 December 2026:

https://axaaaxxx.github.io/axiom.rip/

CI also builds and checks the Cloudflare Pages root-path variant, but Cloudflare is not connected yet. The custom domain `axiom.rip` is not verified as connected: the Pages deployment reports the project URL and the repository has no `CNAME` file.

### Cloudflare Pages (prepared, not connected)

The Astro configuration defaults to the domain root when `GITHUB_PAGES` is unset, so the root-path build is exercised on every CI run. To connect Cloudflare Pages:

1. In Cloudflare, open **Workers & Pages → Create application → Pages → Import an existing Git repository**.
2. Authorize Cloudflare's GitHub integration and select `axaaaxxx/axiom.rip`.
3. Set production branch `main`, build command `npm run build`, output directory `dist`, root directory to the repository root, and Node.js `24` (pinned in `.nvmrc`).
4. Deploy once and confirm the generated `*.pages.dev` site before changing the production domain.

For the apex domain `axiom.rip`, the domain must be an active zone in the same Cloudflare account as the Pages project. Cloudflare requires the domain's nameservers to point to Cloudflare; that change must be approved and made at the domain registrar by the owner. Once the zone is active, use **Pages project → Custom domains → Set up a domain** and add `axiom.rip`. Complete the dashboard's domain-association flow rather than adding an unassociated CNAME by hand.

Cloudflare account authorization, GitHub app approval and domain-zone/registrar access are still required. No Cloudflare project, API token, DNS records or nameserver changes have been created from this session. Until the owner connects and verifies Cloudflare, GitHub Pages remains the working host.

See the official [Cloudflare Pages Git integration guide](https://developers.cloudflare.com/pages/get-started/git-integration/) and [custom domains guide](https://developers.cloudflare.com/pages/configuration/custom-domains/).

See [architecture](docs/architecture.md), [design](docs/design.md), [roadmap](docs/roadmap.md) and [security](docs/security.md).

## Local development and checks

```sh
npm install
npm run dev
npm run build
npm run check:site
```

The site check validates the generated homepage's metadata and semantic structure, the accessible wordmark label, reduced-motion fallback, responsive CSS safeguards, favicon path and text contrast. It is a lightweight regression check, not a substitute for a rendered browser and assistive-technology audit.

## License

Repository software is MIT licensed. Written content and original materials are not separately licensed for reuse unless stated.
