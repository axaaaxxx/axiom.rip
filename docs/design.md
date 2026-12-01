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