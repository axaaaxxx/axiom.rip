# ADR 0001: Static-first architecture

- Status: Accepted for v1
- Date: 2026-12-01

## Context
The initial experience is one minimalist homepage and a wordmark animation, with no dynamic data or server requirements.

## Decision
Use Astro as the proposed static-first framework and native CSS for animation. Deploy on static hosting integrated with Git.

## Consequences
Low operational overhead, no database, and a future Markdown path. Hosting choice remains open.

## Alternatives
Next.js offers more framework/runtime than the initial use case requires. Plain HTML/CSS is simpler but Astro offers a convenient future publishing path.