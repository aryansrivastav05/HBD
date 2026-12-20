/**
 * Centralized Photo Configuration for A Little Universe Called Kanishka
 *
 * All 15 real photographs of Kanishka are stored locally in `public/images/`:
 * - public/images/hero/kanishka-hero.jpg      (Main hero reveal portrait)
 * - public/images/backgrounds/letter-bg.jpg   (Soft backdrop behind the letter)
 * - public/images/gallery/photo-01.jpg .. 14  (Scrapbook gallery)
 */

export type PhotoCategory =
  | 'hero'
  | 'gallery'
  | 'portraits'
  | 'special'
  | 'backgrounds';

export type PhotoAspect = 'portrait' | 'landscape' | 'square' | 'tall';

export interface PhotoEntry {
  id: string;
  /** Path relative to `public/` (with leading `./` for GitHub Pages compatibility) */
  src: string;
  /** Editable handwritten caption shown on the Polaroid / lightbox */
  caption: string;
  /** Category / folder grouping */
  category: PhotoCategory;
  /** Accessible alt text */
  alt: string;
  /** Controls the order in the scrapbook grid */
  position: number;
  /** Suggested visual aspect ratio for the scrapbook frame */
  aspectRatio: PhotoAspect;
  /** Optional memory date (leave empty if not needed) */
  memoryDate?: string;
  /** Optional subtle rotation angle (in degrees) for the scrapbook feel */
  rotation?: number;
  /** Decorative tape style on the frame */
  tapeStyle?: 'blush' | 'gold' | 'lavender' | 'lace' | 'none';
  /** Optional size weight in the asymmetrical masonry grid */
  size?: 'normal' | 'featured';
  /** Placeholder hint shown if a file is ever moved or missing */
  placeholderHint?: string;
}

export const HERO_PHOTO: PhotoEntry = {
  id: 'hero-main',
  src: './images/hero/kanishka-hero.jpg',
  caption: 'The birthday star',
  category: 'hero',
  alt: 'Kanishka smiling in a lavender embroidered saree',
  position: 0,
  aspectRatio: 'portrait',
  placeholderHint: 'public/images/hero/kanishka-hero.jpg',
};

export const LETTER_BACKGROUND_PHOTO: PhotoEntry = {
  id: 'letter-bg',
  src: './images/backgrounds/letter-bg.jpg',
  caption: 'By the sea at dusk',
  category: 'backgrounds',
  alt: 'Kanishka by the sea with city skyline at dusk',
  position: 0,
  aspectRatio: 'landscape',
  placeholderHint: 'public/images/backgrounds/letter-bg.jpg',
};

/**
 * 14 Scrapbook Photo Entries (paired with the Hero portrait = all 15 photos)
 */
export const SCRAPBOOK_PHOTOS: PhotoEntry[] = [
  {
    id: 'scrap-01',
    src: './images/gallery/photo-01.jpg',
    caption: 'Calm skies & ocean breeze',
    category: 'special',
    alt: 'Kanishka by the sea overlooking the skyline at sunset',
    position: 1,
    aspectRatio: 'landscape',
    rotation: -2.0,
    tapeStyle: 'lavender',
    size: 'featured',
    placeholderHint: 'gallery/photo-01.jpg',
  },
  {
    id: 'scrap-02',
    src: './images/gallery/photo-02.jpg',
    caption: 'Evening lights & lavender grace',
    category: 'portraits',
    alt: 'Kanishka in a full-length lavender saree at evening',
    position: 2,
    aspectRatio: 'tall',
    rotation: 2.0,
    tapeStyle: 'gold',
    size: 'featured',
    placeholderHint: 'gallery/photo-02.jpg',
  },
  {
    id: 'scrap-03',
    src: './images/gallery/photo-03.jpg',
    caption: 'Dusk magic by the water',
    category: 'special',
    alt: 'Kanishka standing by the turquoise pool at dusk',
    position: 3,
    aspectRatio: 'tall',
    rotation: -1.6,
    tapeStyle: 'blush',
    size: 'normal',
    placeholderHint: 'gallery/photo-03.jpg',
  },
  {
    id: 'scrap-04',
    src: './images/gallery/photo-04.jpg',
    caption: 'Soft blush & effortless charm',
    category: 'portraits',
    alt: 'Kanishka in a soft blush off-shoulder top',
    position: 4,
    aspectRatio: 'portrait',
    rotation: 2.2,
    tapeStyle: 'lace',
    size: 'normal',
    placeholderHint: 'gallery/photo-04.jpg',
  },
  {
    id: 'scrap-05',
    src: './images/gallery/photo-05.jpg',
    caption: 'Reflections & a warm smile',
    category: 'gallery',
    alt: 'Kanishka smiling in glasses inside a mirror hallway',
    position: 5,
    aspectRatio: 'portrait',
    rotation: -2.4,
    tapeStyle: 'gold',
    size: 'normal',
    placeholderHint: 'gallery/photo-05.jpg',
  },
  {
    id: 'scrap-06',
    src: './images/gallery/photo-06.jpg',
    caption: 'Mirror snapshot magic',
    category: 'gallery',
    alt: 'Kanishka taking a mirror selfie in a floral dress',
    position: 6,
    aspectRatio: 'portrait',
    rotation: 1.7,
    tapeStyle: 'blush',
    size: 'normal',
    placeholderHint: 'gallery/photo-06.jpg',
  },
  {
    id: 'scrap-07',
    src: './images/gallery/photo-07.jpg',
    caption: 'Quiet evening glance',
    category: 'special',
    alt: 'Kanishka looking back over her shoulder in a blue floral kurti',
    position: 7,
    aspectRatio: 'tall',
    rotation: -1.8,
    tapeStyle: 'lavender',
    size: 'normal',
    placeholderHint: 'gallery/photo-07.jpg',
  },
  {
    id: 'scrap-08',
    src: './images/gallery/photo-08.jpg',
    caption: 'Golden glow & sparkles',
    category: 'portraits',
    alt: 'Kanishka in a plum mirror-work ethnic outfit with long earrings',
    position: 8,
    aspectRatio: 'portrait',
    rotation: 2.4,
    tapeStyle: 'gold',
    size: 'normal',
    placeholderHint: 'gallery/photo-08.jpg',
  },
  {
    id: 'scrap-09',
    src: './images/gallery/photo-09.jpg',
    caption: 'A little ray of sunshine',
    category: 'gallery',
    alt: 'Kanishka taking a mirror selfie in a mustard yellow top',
    position: 9,
    aspectRatio: 'portrait',
    rotation: -2.1,
    tapeStyle: 'lace',
    size: 'normal',
    placeholderHint: 'gallery/photo-09.jpg',
  },
  {
    id: 'scrap-10',
    src: './images/gallery/photo-10.jpg',
    caption: 'Simple, soft & lovely',
    category: 'portraits',
    alt: 'Kanishka smiling in a blue floral kurti with dupatta',
    position: 10,
    aspectRatio: 'portrait',
    rotation: 1.6,
    tapeStyle: 'blush',
    size: 'normal',
    placeholderHint: 'gallery/photo-10.jpg',
  },
  {
    id: 'scrap-11',
    src: './images/gallery/photo-11.jpg',
    caption: 'Kind eyes & gentle smile',
    category: 'portraits',
    alt: 'Close-up portrait of Kanishka in a black floral kurti',
    position: 11,
    aspectRatio: 'portrait',
    rotation: -1.3,
    tapeStyle: 'gold',
    size: 'normal',
    placeholderHint: 'gallery/photo-11.jpg',
  },
  {
    id: 'scrap-12',
    src: './images/gallery/photo-12.jpg',
    caption: 'All dressed up & glowing',
    category: 'gallery',
    alt: 'Kanishka seated in a floral plum ethnic suit',
    position: 12,
    aspectRatio: 'portrait',
    rotation: 2.1,
    tapeStyle: 'lavender',
    size: 'normal',
    placeholderHint: 'gallery/photo-12.jpg',
  },
  {
    id: 'scrap-13',
    src: './images/gallery/photo-13.jpg',
    caption: 'A smile worth framing',
    category: 'portraits',
    alt: 'Close-up of Kanishka smiling with jhumkas in plum ethnic wear',
    position: 13,
    aspectRatio: 'portrait',
    rotation: -2.2,
    tapeStyle: 'blush',
    size: 'normal',
    placeholderHint: 'gallery/photo-13.jpg',
  },
  {
    id: 'scrap-14',
    src: './images/gallery/photo-14.jpg',
    caption: 'Here’s to many more smiles ♡',
    category: 'special',
    alt: 'Kanishka seated gracefully in a floral plum suit',
    position: 14,
    aspectRatio: 'portrait',
    rotation: 1.9,
    tapeStyle: 'lace',
    size: 'normal',
    placeholderHint: 'gallery/photo-14.jpg',
  },
];

/** Curated 5-photo highlight strip for the grand finale collage */
export const ALL_COLLAGE_PHOTOS: PhotoEntry[] = [
  SCRAPBOOK_PHOTOS[0], // seaside dusk
  SCRAPBOOK_PHOTOS[2], // poolside dusk
  HERO_PHOTO,          // lavender saree close-up (center star!)
  SCRAPBOOK_PHOTOS[3], // blush off-shoulder
  SCRAPBOOK_PHOTOS[1], // full-length lavender saree
];
