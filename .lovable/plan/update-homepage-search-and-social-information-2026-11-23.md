# Update homepage search and social information

## What changes
Only the homepage title and description change. Google results and link previews (Facebook, Messenger, X, LinkedIn) will show the same text.

**New title (about 45 characters):**
UGC by Clint | UGC Creator in the Philippines

Why: "UGC by Clint" alone only helps people who already know your name. Adding "UGC Creator in the Philippines" matches what brands actually search for, while keeping your brand name first.

**New description (about 150 characters, fits in Google):**
Clint is a Philippines-based UGC creator making authentic short videos for skincare, tech, pet care, travel, lifestyle and gaming brands.

Why: it names your current categories (Study is gone, Lifestyle and Gaming are new) and says "Philippines-based", which helps brands looking for local creators.

## Not changing
- Social preview image, favicon and page content stay the same.
- The new text reaches ugclint.com on the next publish; Google updates it on its own schedule.

## Technical details
- In `src/routes/index.tsx` head(): set `title`/`og:title` to the new title and `description`/`og:description` to the new description; keep og:type and twitter:card.
