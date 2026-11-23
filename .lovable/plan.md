# Two videos per row on mobile

On phones, the video section will show two videos side by side, the same as on tablets. Desktop stays at three per row.

## What changes
- Videos sit in two columns on phone screens instead of one centered column.
- Spacing between videos is slightly tighter on phones so each video stays as large as possible.
- The view-count links under each video use slightly smaller text on phones so they fit on one line.

## Technical details
- `src/routes/index.tsx` line 154: replace `mx-auto max-w-xs ... sm:max-w-none sm:grid-cols-2` with `grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-3`.
- Check the source label/view-count link at 390px width and shrink its text on small screens if it wraps.
- Verify at 390px for no horizontal scrolling and working playback.
