# Roadmap

## M0 — Foundation
- [x] Define purpose and design direction.
- [x] Static-first plan and repository documentation.
- [x] Working GitHub Pages deployment.
- [x] Prepare and CI-test a root-path build for Cloudflare Pages without changing the GitHub Pages project path.
- [ ] Owner-authorized Cloudflare Git integration and production deployment.
- [ ] Configure and independently verify custom-domain DNS and HTTPS.

## M1 — Homepage
- [x] Astro static page and project setup.
- [x] Responsive, centred wordmark.
- [x] Native CSS `ax ↔ axiom` loop with `ax` held in a fixed grid track.
- [x] Static `prefers-reduced-motion` presentation.
- [x] Accessible stable heading label, favicon and metadata.
- [x] No homepage navigation or additional UI.

## M2 — Quality and deployment
- [x] GitHub Pages deployment verified by Actions (run [#53](https://github.com/axaaaxxx/axiom.rip/actions/runs/46869569402), 2 December 2026).
- [x] CI verifies both the GitHub Pages project-path build and Cloudflare root-path build.
- [x] Astro 7 content-layer migration preserves the existing static routes and sample entries.
- [x] Dependency audit: zero known vulnerabilities on the latest verified build.
- [x] Node.js 24 pinned in `.nvmrc` and shared by GitHub Actions and Cloudflare Pages.
- [x] Automated homepage regression checks for semantic markup, accessible naming, reduced motion, responsive CSS safeguards, favicon paths and WCAG AAA text contrast.
- [x] Responsive source review: fluid type sizing, viewport-height fallback and page padding. Real-device checks remain based on prior user-confirmed testing.
- [ ] Complete a rendered browser and assistive-technology accessibility audit.
- [ ] Verify `axiom.rip` DNS, custom-domain binding and HTTPS independently.
- [ ] If approved, connect Cloudflare Pages to GitHub and verify its production deployment.

## Explicitly out of scope for this phase

Optional blog, tag, RSS and Markdown publishing files already exist from earlier work. They are retained, with only the Astro 7 compatibility migration needed to preserve the existing build; they are not linked from the homepage and will not be extended.

No CMS, backend, database, analytics, search or extra homepage UI is planned.

## M3 — Future work
- [ ] Revisit deferred capabilities only after an explicit scope decision.
