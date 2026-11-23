# UGC Creator Portfolio (one page)

Yes, this works. A clean, minimal one-page portfolio in the style of your references: mostly black, white and soft grays, simple typography, with lots of space around everything.

## Sections (top to bottom)
1. **Intro**: your name, a one-line pitch ("UGC Creator making scroll-stopping content for ..."), a short bio, a portrait photo, and two buttons: "See my work" and "Work with me".
2. **Brands I worked with**: a featured case card for your first campaign (brand logo, what you made, deliverables, a result if you have one). Below it, a quiet "Your brand could be next" card so a single brand still looks intentional.
3. **Sample videos**: a grid of vertical (9:16) video cards with a title and type, e.g. "Unboxing", "Testimonial", "Product demo". They play when tapped. Spec or practice videos can go here too.
4. **Social media**: cards for TikTok, Instagram, YouTube and others with your handle and a link.
5. **Contact**: your email, a "Copy email" button, a simple contact form (name, email, brand, message) that opens the visitor's email app, plus a small footer.

## Floating menu and dark mode
- A small pill-shaped menu floats at the bottom center of the screen with links to Intro, Brands, Videos, Socials and Contact. The current section gets highlighted as you scroll.
- A sun/moon button in the menu switches between light and dark mode and remembers the choice.
- On phones the menu shows icons only so it stays compact.

## Content
I'll use realistic placeholder text, photos and videos first, then swap in your real ones. After approval I'll ask for your name, niche, brand name, video files or links, social handles and email.

## Recommendations
- **Rates or packages**: an optional "Starting at" line or 2 to 3 package cards. Brands like knowing the price upfront.
- **Spec videos**: make 2 to 3 practice ads for brands you love. Most new UGC creators fill their portfolio this way.
- **Downloadable media kit / rate card** (PDF link).
- **Niches and skills tags**, e.g. "Skincare · Hooks · Voiceover · Unboxing".
- **Custom domain**: once it's published, you can connect your domain in Project Settings → Domains.

## Technical details
- Single route `/` with in-page anchor sections (the user explicitly asked for one scrolling page). Full head() metadata.
- Theme tokens in styles.css (neutral oklch palette for light and dark), a class-based `.dark` toggle stored in localStorage and applied before paint to avoid a flash.
- IntersectionObserver for active nav state; smooth scrolling.
- Content kept in one data file so it's easy to swap out. Videos use `<video>` with a poster, or TikTok/YouTube embeds.
- No backend needed; the contact form uses a mailto link. A database-backed inbox can be added later with Lovable Cloud.
