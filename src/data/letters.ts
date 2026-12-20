/**
 * Interactive "Open When..." Envelopes & Main Birthday Letter
 *
 * Every message below is warm, thoughtful, and easy to edit in one place.
 */

export interface OpenWhenEnvelope {
  id: string;
  title: string;
  shortPrompt: string;
  /** Distinct soft pastel palette for each envelope */
  palette: {
    envelopeBg: string;
    envelopeFlap: string;
    envelopeBorder: string;
    sealColor: string;
    paperBg: string;
    accentText: string;
  };
  greeting: string;
  message: string[];
  closing: string;
  doodle: 'sparkle' | 'heart' | 'sun' | 'gift' | 'flower';
}

export const OPEN_WHEN_ENVELOPES: OpenWhenEnvelope[] = [
  {
    id: 'smile',
    title: 'Open when you need a smile',
    shortPrompt: 'A little pocket of brightness',
    palette: {
      envelopeBg: '#F6DDE5',
      envelopeFlap: '#F0CFD9',
      envelopeBorder: '#DFB6C4',
      sealColor: '#C78E9F',
      paperBg: '#FFFBF6',
      accentText: '#9C6478',
    },
    greeting: 'Hey Kanishka,',
    message: [
      'Pause for a second, take a tiny breath, and picture one of your favorite silly memories.',
      'You have the kind of smile that quietly makes a whole room feel lighter — and the world genuinely looks a little prettier when you are laughing.',
      'Whatever you are doing right now, I hope something delightfully unexpected makes you smile today.',
    ],
    closing: 'Sending a pocket full of smiles ♡',
    doodle: 'heart',
  },
  {
    id: 'low',
    title: 'Open when you feel low',
    shortPrompt: 'Gentle words for heavy days',
    palette: {
      envelopeBg: '#E9E2F4',
      envelopeFlap: '#DCD2EC',
      envelopeBorder: '#C7B8DE',
      sealColor: '#A38EC4',
      paperBg: '#FCF9FF',
      accentText: '#6F588F',
    },
    greeting: 'Dear Kanishka,',
    message: [
      'It is completely okay to have quiet, tired, or cloudy days. You do not have to sparkle every single minute to still be wonderful.',
      'Be gentle with yourself, drink some water, rest if you need to, and remember that heavy moments never last forever.',
      'Even on the days you feel a little dim, you are still deeply appreciated just as you are.',
    ],
    closing: 'Rooting for brighter mornings for you ♡',
    doodle: 'flower',
  },
  {
    id: 'motivation',
    title: 'Open when you need motivation',
    shortPrompt: 'A tiny cheerleader note',
    palette: {
      envelopeBg: '#F6EADB',
      envelopeFlap: '#ECD9C1',
      envelopeBorder: '#D8B78A',
      sealColor: '#C59A63',
      paperBg: '#FFFBF4',
      accentText: '#8A673B',
    },
    greeting: 'You’ve got this, Kanishka!',
    message: [
      'Look at how far you have already come and all the little challenges you quietly figured out along the way.',
      'You do not need to solve everything at once — just take one small, brave step today. Your effort matters more than perfection.',
      'Never forget what you are capable of when you believe in yourself.',
    ],
    closing: 'Cheering for every dream you chase ✨',
    doodle: 'sun',
  },
  {
    id: 'surprise',
    title: 'Open when you want a little surprise',
    shortPrompt: 'A mini birthday coupon',
    palette: {
      envelopeBg: '#F9E9EE',
      envelopeFlap: '#F2D5DF',
      envelopeBorder: '#D8AEBC',
      sealColor: '#B57288',
      paperBg: '#FFF9F5',
      accentText: '#9C6478',
    },
    greeting: 'Surprise! 🎉',
    message: [
      'Consider this an official, non-expiring digital voucher for:',
      '• One favorite dessert or treat of your choice\n• One unhurried coffee, walk, or fun outing\n• One extra-loud birthday cheer whenever you claim it',
      'No fine print, no expiration date — just a small excuse to celebrate you.',
    ],
    closing: 'Redeem whenever your heart says so ♡',
    doodle: 'gift',
  },
  {
    id: 'special',
    title: 'Open when you need a reminder of how special you are',
    shortPrompt: 'Read this slowly',
    palette: {
      envelopeBg: '#EFE3E7',
      envelopeFlap: '#E4CFD6',
      envelopeBorder: '#C78E9F',
      sealColor: '#9C6478',
      paperBg: '#FFF8F2',
      accentText: '#7D4E5E',
    },
    greeting: 'Always remember this,',
    message: [
      'You do not have to do anything extraordinary to be worth celebrating. Your kindness, your warmth, your laughter, and your unique way of seeing the world already make you one of a kind.',
      'Some people leave soft, happy footprints everywhere they go — and you are definitely one of them.',
      'Thank you for simply being Kanishka.',
    ],
    closing: 'Stay wonderfully, unapologetically you ♡',
    doodle: 'sparkle',
  },
];

export const MAIN_LETTER = {
  heading: 'Something I wanted to tell you...',
  sealLabel: 'K',
  paragraphs: [
    'Dear Kanishka,',
    'Some people bring a little extra brightness into the world simply by being themselves.',
    'I hope today reminds you how wonderful you are and how much happiness you deserve.',
    'May the coming year bring you beautiful opportunities, countless smiles, exciting adventures and memories that make you smile every time you think about them.',
    'Never stop being your wonderful self.',
    'Keep smiling, keep shining and keep making the world a little more beautiful.',
    'Wishing you the happiest birthday!',
    'With lots of warm wishes ♡',
  ],
};

