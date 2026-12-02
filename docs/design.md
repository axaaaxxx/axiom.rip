# Design specification

Identity: ax; full identity: axiom; domain: axiom.rip.

## Homepage
- Full viewport, centred wordmark.
- No navigation, tagline, feed or decorative UI.
- Dark canvas and off-white text initially.

## Motion
Reveal and retract `iom` while `ax` stays anchored. Fade and translate added letters subtly (4–8px). Avoid typewriter cursors and flashy effects. Transition duration approximately 180–350ms; tune in implementation.

## Accessibility
Respect `prefers-reduced-motion`; static alternative, stable accessible label, legible contrast, responsive sizing and no layout shift.

## Visual constraints
Monochrome, typography-led, minimal dependencies.

## Typography
- Google Sans Flex Variable for the wordmark, headings, navigation, body copy and metadata.
- Google Sans Code Variable for inline code and fenced code examples.
- Bundle both variable fonts locally through Fontsource; do not load them from a third-party font CDN at runtime.
- Retain Astro's Shiki syntax highlighting and existing dark palette. Code blocks use restrained borders, padding and horizontal scrolling; inline code uses a subtle monochrome surface.
- Disable synthetic font styles and retain system sans-serif and monospace fallbacks.
- Font files are distributed under the SIL Open Font License 1.1; see `public/fonts/OFL.txt`.
