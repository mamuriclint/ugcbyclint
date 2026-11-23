# Minimal social links + icons in floating menu

## 1. "Where to find me" — minimal links (Abie Maxey footer style)
- Replace the bordered list rows with one simple line of small text links: `Instagram · TikTok · Facebook · Email`, muted colour, underline/darken on hover, small arrow on hover.
- Email link copies the address on click (shows "Copied" briefly) and keeps a mailto fallback.
- Follower counts removed from this row (they already show in the Home stats).
- Heading "Let's make something together." and the contact form stay as they are; reply-time note stays.

## 2. Floating menu — icons before text (bryllim.com style)
- Desktop: show icon + label together (Home, Brands, Videos, Find me).
- Mobile: keep icons only so the menu still fits.
- Icons: Home = house, Brands = briefcase, Videos = play, Find me = mail.

## Technical details
- Edit `src/routes/index.tsx` find-me block and `FloatingNav.tsx` (remove `sm:hidden` on icon, swap User for Home icon).
- Verify desktop/mobile with Playwright, run existing tests.
