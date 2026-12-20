# Adding Kanishka's Real Photographs

Keep all photographs local inside this `public/images/` directory — never upload personal photos to third-party hosts.

## Folder Map
- `hero/kanishka-hero.jpg` — Best portrait for the main birthday hero reveal.
- `gallery/photo-01.jpg` through `photo-12.jpg` (up to `photo-20.jpg`) — Photos for the Pinterest scrapbook.
- `portraits/` — Extra portrait shots (reference them in `src/data/photos.ts`).
- `memories/memory-01.jpg` through `memory-05.jpg` — Photos for the vertical memory timeline (`src/data/memories.ts`).
- `special/` — Special highlights.
- `backgrounds/letter-bg.jpg` — Optional soft photo behind the birthday letter.

## Tips
1. Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`.
2. If you use a different filename or extension (like `.png`), update the matching `src` entry in `src/data/photos.ts` or `src/data/memories.ts`.
3. Keep the leading `./` in paths (e.g. `./images/gallery/photo-01.jpg`) so the site works cleanly on Netlify, Vercel, and GitHub Pages.
4. For fast mobile loading, resizing large images to ~1400px on the longest edge keeps quality crisp while loading quickly.

