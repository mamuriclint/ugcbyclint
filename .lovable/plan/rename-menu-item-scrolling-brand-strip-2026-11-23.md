# Rename menu item + scrolling brand strip

## 1. Floating menu
- Rename "Find me" to "Contact Me" (still jumps to the Where to find me section). On phones it stays icon-only.

## 2. "Brands I've worked with" — endless scrolling strip
- Replace the big grid with one slim row of small brand cards that slides sideways forever.
- Each card is compact: logo (grey, colour on hover) with the brand type underneath in small text, tight spacing.
- Soft fade on the left and right edges; the strip pauses when hovered.
- Visitors who turn off motion on their device see a still row they can swipe instead.

## Technical details
- `FloatingNav.tsx`: label change.
- `src/routes/index.tsx`: render brands list twice in a flex track animated with a CSS `marquee` keyframe (translateX 0 to -50%), mask-image edge fade, `hover:[animation-play-state:paused]`, reduced-motion fallback in `src/styles.css`.
- Verify desktop/mobile with Playwright and run existing tests.
