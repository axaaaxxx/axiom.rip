# Roadmap

## M0 — Foundation
- [x] Define purpose and design direction.
- [x] Static-first plan.
- [x] Repository foundation documentation.
- [ ] Confirm hosting and DNS.

## M1 — Homepage
- [x] Astro page and project setup.
- [x] Responsive wordmark.
- [x] CSS ax ↔ axiom animation.
- [x] Reduced-motion support.
- [x] Favicon and metadata.

## M2 — Quality and deployment
- [x] Validate build (successful GitHub Actions build/deployment).
- [x] Accessibility source review (semantic structure, landmarks, labels, reduced-motion, responsive CSS; full rendered audit remains outstanding).
- [x] Test mobile and desktop in real browsers/devices (user-confirmed).
- [x] Deploy via GitHub Pages Actions.
- [ ] Verify custom domain DNS and HTTPS independently.

## M3 — Publishing
### Implementation
- [x] Define Astro blog content collection and frontmatter schema.
- [x] Add Markdown article authoring workflow and draft handling.
- [x] Implement static individual article pages and minimal article layout.
- [x] Implement chronological blog archive.
- [x] Implement tag/topic pages.
- [x] Generate RSS feed at `/rss.xml`.
- [ ] Validate metadata, canonical URLs, draft and future-date exclusion.
- [ ] Test content, accessibility, responsive layouts and build.
- [ ] Deploy and verify publishing workflow via GitHub Actions.

### Samples
- [x] Add sample published posts for demonstration and testing.
- [x] Add an unpublished draft to test draft exclusion.

### Optional (after core)
- [ ] Evaluate and implement lightweight client-side search if justified by content size.

## M4 — Future enhancements (not committed)
- [ ] Evaluate further features only when needed.
