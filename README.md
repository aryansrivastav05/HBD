# A Little Universe Called Kanishka

A personalized, Pinterest-inspired coquette birthday surprise website built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

Birthday: **21 December 2026**

## What's Inside (10 Experiences)
1. **The Secret Invitation** — Cream & blush envelope with pink wax seal, opening animation, and handwritten reveal.
2. **The Grand Birthday Reveal** — Editorial hero with portrait framing, ribbon bows, florals, and golden details.
3. **The Kanishka Scrapbook** — Pinterest-inspired asymmetrical masonry gallery with Polaroid frames, washi tape, captions, and full-screen lightbox (keyboard + button navigation).
4. **Little Things That Make You Special** — Interactive pastel compliment cards that unfold handwritten notes.
5. **A Timeline of Little Moments** — Vertical scrapbook timeline with optional dates and editable memories.
6. **Open When You Need a Little Magic** — Five pastel wax-sealed envelopes that unfold into personal letters.
7. **The Little Gift Box** — Interactive wrapped pink gift box with animated lid, satin ribbon, and confetti burst.
8. **The Birthday Cake** — Multi-tier frosted cake with flickering candles, blow-out button (no microphone required), smoke wisps, and confetti.
9. **A Letter for Kanishka** — Sealed envelope unfolding onto lined cream stationery with gradual paragraph reveal.
10. **The Final Celebration** — Animated photo collage, fireworks, heartfelt finale, and replay button.

## Running Locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Adding Real Photographs

Place Kanishka's real photographs inside `public/images/` (all local, never uploaded to third-party hosts):

- `public/images/hero/kanishka-hero.jpg` — Main hero portrait
- `public/images/gallery/photo-01.jpg` ... `photo-12.jpg` (easily expand up to 20) — Scrapbook gallery
- `public/images/memories/memory-01.jpg` ... `memory-05.jpg` — Timeline memories
- `public/images/backgrounds/letter-bg.jpg` — Optional soft background behind the birthday letter

Then customize filenames, captions, order, and aspect ratios inside `src/data/photos.ts` and `src/data/memories.ts`. Missing photos gracefully display a soft coquette placeholder card showing the expected file path.

## Personalizing Text & Messages

Everything is centralized so you never have to hunt through components:

- `src/data/birthdayConfig.ts` — Name, birthday, headings, taglines, compliment cards, gift/cake/finale text, and music settings.
- `src/data/photos.ts` — Hero photo, background photo, and all scrapbook entries.
- `src/data/memories.ts` — Vertical timeline entries.
- `src/data/letters.ts` — Five "Open When..." envelopes and the main birthday letter.

## Background Music (Optional)

Place an audio file you own or have permission to use at `public/audio/birthday-song.mp3`.
- Audio never autoplays before user interaction.
- If no MP3 is provided, the player gracefully runs in silent mode while keeping gentle Web Audio interaction chimes (mutable from the floating player).

## Privacy Note

This project includes `<meta name="robots" content="noindex, nofollow, noarchive" />` and contains **zero analytics, cookies, or tracking**.
**Important:** `noindex` only asks search engines not to list the page — it does **not** make a public URL private. Anyone with the link can view it. If you want true privacy, enable password protection or access controls at the hosting level (e.g., Netlify Password Protection, Vercel Password Protection, Cloudflare Access, or private hosting).

## Deployment

### Netlify
1. Push this folder to a Git repository (or drag-and-drop `dist/` after running `npm run build`).
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel
1. Import the repository in Vercel.
2. Framework preset: **Vite**
3. Build command: `npm run build`, Output directory: `dist`

### GitHub Pages
1. This project already uses `base: './'` in `vite.config.ts`.
2. Build with `npm run build` and deploy the `dist/` directory using the `gh-pages` branch or GitHub Actions Pages workflow.

