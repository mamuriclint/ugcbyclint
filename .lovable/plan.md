# Switch to the Paper & Lime palette

Replace Warm Mocha with the Paper & Lime look from Project Revival. The site stays light-only and minimal, and the "Where to find me" band stays dark.

## Colors
- Paper background (#F5F1E6), with slightly deeper paper for cards and tiles
- Ink near-black text (#1F1F1C), with a warm gray for secondary text
- Lime highlight (#DDF36B), used sparingly: the active menu item, focus rings, link underlines and the highlights on the dark band
- Muted olive (#6B7350) for small details such as hover lines
- The "Available for collaborations" badge stays green, made a bit deeper so it doesn't blend into the lime
- "Where to find me" band: ink background, paper text, lime highlights
- Favicon: ink square with a paper "C"

## What stays the same
Layout, text, sections, the glass top menu, animations and click sounds.

## Technical details
- Only the color values in `src/styles.css` `:root` change: background, foreground, card, muted, border, input, ring, tile, nav, glass and section-accent tokens. All values stay in oklch.
- Lime is ink-on-lime only, never lime text on paper, because the contrast is too low.
- Update the `public/favicon.svg` fills.
- Replace the Warm Mocha palette memory and the Core line with Paper & Lime.
- Check contrast and look at desktop and mobile in the preview.
