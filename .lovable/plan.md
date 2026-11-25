# Show Vietnam as your current country

- The 📍 pin will show the Vietnam flag.
- The Philippines flag moves into your visited flags, first in that row: 📍 [VN] · [PH] [HK] [MO] [TW] [TH].
- The "UGC Creator · Philippines" line at the top, and the search title and description, stay the same because you're still a Philippines-based creator. Tell me if you want those changed too.

## Technical details
- In `src/data/portfolio.ts`, add `{ name: "Vietnam", code: "vn", current: true }` and remove `current` from the Philippines entry. The layout code doesn't change.
