# UGC Creator Portfolio (one page)

A clean, minimal one-page portfolio: mostly black, white and soft grays, an elegant serif headline, and plenty of space around everything.

## Sections
1. **Intro**: photo, name, a one-line pitch, a short bio, niche tags, and the buttons "See my work" and "Find me".
   - Niches: **Study & Productivity** (from the Astra AI campaign), Skincare, Tech Finds, Pet Tips, Travel.
2. **Brands I've worked with**: a featured Astra AI campaign card (what you made and the deliverables).
3. **Sample videos**: vertical 9:16 video cards with labels (Testimonial, App demo, Unboxing...). They play when tapped.
4. **Where to find me**: social media and contact in one section. A clean list of TikTok, Instagram and others with links, your email with a "Copy" button, and a short message form that opens the visitor's email app.

No rates, packages or media kit.

## Floating menu and dark mode
- A dark pill-shaped menu floats at the bottom with Intro · Brands · Videos · Find me. The current section is highlighted as you scroll.
- A moon/sun button switches between light and dark mode and remembers the choice. Phones get a compact version.

## Animations (subtle, minimal)
- Sections gently fade and slide up as you scroll to them.
- The intro text and niche tags appear one after another when the page loads.
- Smooth scrolling when you tap a menu item, and the highlight glides to the active item.
- Cards and video tiles lift slightly when you point at them. Light and dark mode fade into each other.
- Animations turn off automatically for visitors who set their device to reduce motion.

## Videos
- Recommended: upload your video files (MP4) here. They're saved with your site, load fast, play cleanly on the page with no other app's logo or "follow" pop-ups, and keep working even if a post gets deleted.
- Optional: each video can also link to its original TikTok/Instagram post.
- Keep each clip short (under about 60 seconds) and small (under about 50 MB) so the page stays fast.

## Content
Placeholder text and video spots are used until you send your real name, photo, bio, social handles, email and videos.

## Custom domain
After publishing, connect your domain in Project Settings → Domains.

## Technical details
- Single `/` route with in-page anchors (one scrolling page was requested explicitly). Full head() metadata.
- Neutral oklch tokens for light and dark, an Instrument Serif and Geist font pairing, a class-based `.dark` toggle stored in localStorage and applied before paint.
- IntersectionObserver for the active menu item.
- Content lives in one data file. Videos are stored as project media assets and shown with `<video playsInline>` plus a poster image.
