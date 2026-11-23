# Update homepage search and social information

## What changes
Only the homepage title and description change. Google results and link previews (Facebook, Messenger, X, LinkedIn) will show the same text.

**Title (kept as you chose before):**
UGC by Clint

**New description (about 150 characters, fits in Google):**
Clint is a Philippines-based UGC creator making authentic short videos for skincare, tech, pet care, travel, lifestyle and gaming brands.

Why: it now names your current categories (Study is gone, Lifestyle and Gaming are new) and says "Philippines-based", which helps brands searching for local creators.

## Not changing
- Social preview image, favicon and page content stay the same.
- The new text reaches ugclint.com on the next publish; Google updates it on its own schedule.

## Technical details
- In `src/routes/index.tsx` head(): set `description` and `og:description` to the new text; keep `title` and `og:title` as "UGC by Clint", plus existing og:type and twitter:card.
