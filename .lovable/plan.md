# Label the current country

- Change the flag row to read: `Currently in [PH flag] Philippines · Been to [HK] [MO] [TW] [TH]`.
- Remove the green ring around the Philippines flag, since the words now say what it means.
- Keep it small and muted to match the location line. Other flags stay slightly faded and show their country name when someone points at them.
- On phones it wraps neatly onto two lines if needed.

## Technical details
- Edit the countries `<ul>` in `src/routes/index.tsx`: render the `current` country first, with its label, then the rest under "Been to". The data in `profile.countries` stays the same.
- Check desktop and mobile with Playwright.
