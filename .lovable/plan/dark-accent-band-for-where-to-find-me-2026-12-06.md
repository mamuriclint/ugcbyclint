# Dark accent band for "Where to find me"

Keep Home, Brands and Videos on the current plain background. Give the "Where to find me" section (social icons, contact form and buttons) a full-width dark band so it stands out as the place to get in touch.

## What changes
- Light mode: the Find Me section gets a near-black band (about #1A1A1A) that runs edge to edge, with white text, light icons and light form fields.
- Dark mode: the band becomes a slightly lighter charcoal than the page, so it still stands out.
- The green "Available" styling, button styles and the pulsing dot stay as they are.
- The footer stays on the normal page background below the band.
- The floating top menu, scroll tracking and click sounds keep working as before.

## Technical details
- In src/routes/index.tsx, wrap the `#find-me` section in a full-bleed band (break out of the max-w-6xl container) with rounded or straight edges, keeping scroll-mt so menu jumps still land correctly.
- Add a scoped dark-surface token in src/styles.css (e.g. `.section-accent` that overrides --background, --foreground, --muted, --border, --input for its children), so the form, inputs and buttons pick up inverted colors without per-element changes.
- Check light/dark mode and phone width in the browser, including the readability of the form fields and the email-copy confirmation.
