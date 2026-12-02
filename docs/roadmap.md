# Roadmap

## M0 — Foundation
- [x] Define purpose and design direction.
- [x] Static-first plan and repository documentation.
- [x] Choose a working static host: GitHub Pages.
- [ ] Confirm final hosting choice (Cloudflare Pages preferred if account access is approved).
- [ ] Configure and independently verify custom-domain DNS and HTTPS.

## M1 — Homepage
- [x] Astro static page and project setup.
- [x] Responsive, centred wordmark.
- [x] Native CSS `ax ↔ axiom` loop with `ax` held in a fixed grid track.
- [x] Static `prefers-reduced-motion` presentation.
- [x] Accessible stable heading label, favicon and metadata.
- [x] No homepage navigation or additional UI.

## M2 — Quality and deployment
- [x] Build validated by GitHub Actions (run [#40](https://github.com/axaaaxxx/axiom.rip/actions/runs/46625684825), 1 December 2026).
- [x] GitHub Pages artifact uploaded and deployment reported successful.
- [x] Source-level accessibility review: semantic heading, hidden animated suffix, reduced-motion alternative and high-contrast palette.
- [x] Responsive source review: fluid type sizing, viewport-height fallback and page padding. Real-device checks remain based on the prior user-confirmed testing.
- [ ] Complete a rendered browser accessibility audit.
- [ ] Review and resolve dependency audit findings before treating the dependency baseline as clean.
- [ ] Verify `axiom.rip` DNS, custom-domain binding and HTTPS independently.
- [ ] If approved, connect Cloudflare Pages to GitHub and verify its production deployment.

## Explicitly out of scope for this phase

Optional blog, tag, RSS and Markdown publishing files already exist in the repository from earlier work. They are retained unchanged for continuity, are not linked from the homepage, and will not be extended as part of this identity-page and deployment task.

No CMS, backend, database, analytics, search or extra homepage UI is planned.

## M3 — Future work
- [ ] Revisit deferred capabilities only after an explicit scope decision.
