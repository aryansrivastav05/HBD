/**
 * Centralized Personalization Config for A Little Universe Called Kanishka
 *
 * Edit anything here to customize the entire experience without touching
 * individual React components.
 */

export interface ComplimentCard {
  id: string;
  title: string;
  subtitle: string;
  handwrittenNote: string;
  pastelBg: string;
  borderColor: string;
  accentColor: string;
  icon: 'smile' | 'heart' | 'sparkles' | 'sun' | 'feather' | 'star' | 'flower';
}

export const BIRTHDAY_CONFIG = {
  name: 'Kanishka',
  birthday: '2026-12-21',
  birthdayDisplay: '21 December 2026',
  relationship: 'Someone special',
  theme: 'Pinterest Coquette',
  photoCount: '10-20',

  siteTitle: 'A Little Universe Called Kanishka',
  tagline: 'A little place filled with smiles, memories, wishes and everything beautiful.',

  colors: {
    blushPink: '#F6DDE5',
    babyPink: '#F9E9EE',
    cream: '#FFF8F0',
    champagneGold: '#D8B78A',
    dustyRose: '#C78E9F',
    lavender: '#E9E2F4',
    deepRose: '#9C6478',
    softBrown: '#725B59',
  },

  invitation: {
    eyebrow: 'For someone special · 21 Dec 2026',
    line1: 'Hey Kanishka...',
    line2: 'I have prepared a little surprise for you.',
    line3: 'Are you ready to enter your little world?',
    buttonLabel: 'Open Your Surprise ♡',
    revealNote: 'A little birthday universe, wrapped with care — just for you.',
    enterButtonLabel: 'Step Inside ✨',
  },

  hero: {
    eyebrow: '21 December 2026 · A Special Day',
    heading: 'Happy Birthday, Kanishka!',
    description:
      'Today, the world celebrates someone who deserves all the happiness, magic and beautiful moments life has to offer.',
    scrollPrompt: "There's a little more waiting for you...",
  },

  scrapbook: {
    eyebrow: 'The Kanishka Scrapbook',
    heading: 'A collection of little moments...',
    description: 'Some moments are too beautiful to stay inside a camera roll.',
  },

  compliments: {
    eyebrow: 'Tap any card to unfold a note',
    heading: 'Little things that make you, YOU.',
    description:
      'A few small reminders of all the gentle warmth and light you bring into the world.',
  },

  envelopes: {
    eyebrow: 'Five Little Seals',
    heading: 'Open when you need a little magic.',
    description:
      'Tap any wax-sealed envelope whenever you want a gentle note, a smile, or a tiny reminder.',
  },

  giftBox: {
    eyebrow: 'A Wrapped Surprise',
    heading: "There's one more little surprise...",
    buttonLabel: 'Unwrap Your Gift',
    revealedTitle: 'A Year Full of Magic',
    revealedMessage:
      'May every single month ahead bring you soft mornings, exciting new chapters, genuine laughter, dreams coming true, and people who celebrate you just the way you are.',
    revealedTag: 'Unwrapped with warm wishes ♡',
  },

  cake: {
    eyebrow: 'Birthday Ritual',
    heading: 'Make a wish, Kanishka!',
    instruction: 'Close your eyes for a second, think of a wish, and tap below.',
    buttonLabel: 'Blow Out the Candles ✨',
    wishGrantedTitle: 'Wish sent to the stars! ♡',
    wishGrantedMessage:
      'May every quiet wish you just made find its way to you in the most beautiful way.',
    relightLabel: 'Light the Candles Again',
  },

  celebration: {
    eyebrow: 'The Grand Finale',
    heading: 'Happy Birthday, Kanishka!',
    message:
      'May your life always be filled with beautiful surprises, genuine happiness, endless laughter and countless reasons to smile.',
    finalLine: 'Stay magical. Stay wonderful. Stay YOU. ♡',
    replayLabel: 'Experience It Again',
  },

  music: {
    enabled: true,
    src: './audio/birthday-song.mp3',
    trackTitle: 'Happy Birthday Lullaby',
    trackSubtitle: 'Soft, peaceful melody',
    defaultVolume: 0.72,
  },
} as const;

/**
 * Editable Compliment Cards
 * These are gentle, customizable placeholder compliments — edit freely in one place.
 */
export const COMPLIMENT_CARDS: ComplimentCard[] = [
  {
    id: 'smile',
    title: 'Your beautiful smile',
    subtitle: 'Little note 01',
    handwrittenNote:
      'The kind of smile that quietly turns an ordinary minute into a warm, bright memory.',
    pastelBg: '#FCEFF3',
    borderColor: '#EAC7D3',
    accentColor: '#9C6478',
    icon: 'smile',
  },
  {
    id: 'kindness',
    title: 'Your kindness',
    subtitle: 'Little note 02',
    handwrittenNote:
      'A gentle heart is one of the rarest things in the world — thank you for bringing yours wherever you go.',
    pastelBg: '#F4EFFA',
    borderColor: '#D6C8E8',
    accentColor: '#766094',
    icon: 'heart',
  },
  {
    id: 'energy',
    title: 'Your energy',
    subtitle: 'Little note 03',
    handwrittenNote:
      'Whether it is a laugh, a spark of excitement, or calm comfort — your presence genuinely lifts the mood.',
    pastelBg: '#FCF3E6',
    borderColor: '#E5CFAF',
    accentColor: '#946F40',
    icon: 'sparkles',
  },
  {
    id: 'happiness',
    title: 'Your little moments of happiness',
    subtitle: 'Little note 04',
    handwrittenNote:
      'The way you appreciate the tiny, pretty, everyday things makes life feel a little more like a movie.',
    pastelBg: '#F9E9EE',
    borderColor: '#E0BCC8',
    accentColor: '#9C6478',
    icon: 'sun',
  },
  {
    id: 'uniqueness',
    title: 'Your uniqueness',
    subtitle: 'Little note 05',
    handwrittenNote:
      'There is genuinely no one else quite like you — your thoughts, your style, your laugh, your whole vibe.',
    pastelBg: '#F5ECF0',
    borderColor: '#D7BCC7',
    accentColor: '#7F5262',
    icon: 'feather',
  },
  {
    id: 'ordinary',
    title: 'Making ordinary days special',
    subtitle: 'Little note 06',
    handwrittenNote:
      'Even the simplest days somehow feel lighter and worth remembering when you are part of them.',
    pastelBg: '#F1ECF8',
    borderColor: '#D1C4E2',
    accentColor: '#6E5A8A',
    icon: 'star',
  },
  {
    id: 'joy',
    title: 'The happiness you bring',
    subtitle: 'Little note 07',
    handwrittenNote:
      'People around you are lucky to know you — you leave warmth and smiles behind without even trying.',
    pastelBg: '#FDF1EA',
    borderColor: '#E6CBB8',
    accentColor: '#8B6249',
    icon: 'flower',
  },
];

