# Warm Mocha color refresh

Switch the portfolio from neutral gray and white to the Warm Mocha palette. The layout, content and light-mode-only setup stay the same.

## The palette
- Page background: cream #F6F1EA
- Text and main buttons: espresso #2B211C
- Accent for links, hovers, the cursor ring and active menu items: mocha #A47864
- Cards, pills, borders and soft surfaces: latte #E8DDD0
- Secondary text: a warm taupe instead of gray
- "Where to find me" band: deep espresso instead of near-black, with cream text and mocha highlights
- The green "Available for collaborations" badge stays green so it still stands out

## What changes
- Background, text, cards, borders, niche pills, brand strip cards, and video card frames
- The floating top menu glass, tinted warm
- Contact fields and buttons inside the dark band
- The favicon's dark square changes to espresso to match
- The custom pointer and active-menu highlight use mocha

## Technical details
- Update only the color tokens in the `:root` block of `src/styles.css` (background, foreground, card, primary, secondary, muted, accent, border, input, ring, nav) and the accent-band tokens, converting the hex values to oklch.
- Check for hard-coded neutrals in `src/routes/index.tsx`, `FloatingNav.tsx`, `InteractionEffects.tsx` and the glass utilities, and swap them for tokens.
- Update the fill in `public/favicon.svg`.
- Check text contrast against WCAG AA on the cream and espresso surfaces, and check desktop and phone in the browser.
- Save the palette to project memory as a design rule.
