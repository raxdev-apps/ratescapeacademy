import type { Lang } from './knowledgeAlbum';

const RAXDEV_BASE = 'https://raxdev-apps.github.io/';

export const RATESCAPE_MEDIA = {
  icon: `${RAXDEV_BASE}assets/icons/apps/ratescape.png`,
  keyart: {
    sl: `${RAXDEV_BASE}assets/products/ratescape/keyart-sl.webp`,
    en: `${RAXDEV_BASE}assets/products/ratescape/keyart-en.webp`,
  },
  showcaseUrl: 'https://raxdev-apps.github.io/izdelki/ratescape/',
} as const;

export interface GalleryShot {
  id: string;
  device: 'desktop' | 'mobile';
  src: Record<Lang, string>;
  caption: Record<Lang, string>;
  tag: Record<Lang, string>;
}

export const RATESCAPE_GALLERY: GalleryShot[] = [
  {
    id: 'd01',
    device: 'desktop',
    src: {
      sl: `${RAXDEV_BASE}assets/products/ratescape/d01-sl.webp`,
      en: `${RAXDEV_BASE}assets/products/ratescape/d01-en.webp`,
    },
    caption: {
      sl: 'Na mizi ali na zaslonu: škatla in igra na vseh napravah',
      en: 'On the table or on screen: the box and game on every device',
    },
    tag: { sl: 'Celoten pregled', en: 'Full Overview' },
  },
  {
    id: 'd02',
    device: 'desktop',
    src: {
      sl: `${RAXDEV_BASE}assets/products/ratescape/d02-sl.webp`,
      en: `${RAXDEV_BASE}assets/products/ratescape/d02-en.webp`,
    },
    caption: {
      sl: 'Sedem tabel, ena igra — okrogle in kvadratne v lesu, zlatu in kremi',
      en: 'Seven boards, one game — round and square in wood, gold, and cream',
    },
    tag: { sl: '7 igralnih tabel', en: '7 Boards' },
  },
  {
    id: 'd03',
    device: 'desktop',
    src: {
      sl: `${RAXDEV_BASE}assets/products/ratescape/d03-sl.webp`,
      en: `${RAXDEV_BASE}assets/products/ratescape/d03-en.webp`,
    },
    caption: {
      sl: 'Začetni zaslon igre na računalniku',
      en: 'Start screen on desktop',
    },
    tag: { sl: 'Računalnik', en: 'Desktop' },
  },
  {
    id: 'd04',
    device: 'desktop',
    src: {
      sl: `${RAXDEV_BASE}assets/products/ratescape/d04-sl.webp`,
      en: `${RAXDEV_BASE}assets/products/ratescape/d04-en.webp`,
    },
    caption: {
      sl: 'Tabla in igralna podloga z denarnim tokom na tablici',
      en: 'Board and cashflow mat on a tablet',
    },
    tag: { sl: 'Tabla & podloga', en: 'Board & Mat' },
  },
  {
    id: 'd05',
    device: 'desktop',
    src: {
      sl: `${RAXDEV_BASE}assets/products/ratescape/d05-sl.webp`,
      en: `${RAXDEV_BASE}assets/products/ratescape/d05-en.webp`,
    },
    caption: {
      sl: 'Karta podjetja: vodite sami (−15 % plače) ali najmete vodjo (60 % pasivno)',
      en: 'Business card: run solo (−15% salary) or hire a manager (60% passive)',
    },
    tag: { sl: 'Odločitev posla', en: 'Business Deal' },
  },
  {
    id: 'd06',
    device: 'desktop',
    src: {
      sl: `${RAXDEV_BASE}assets/products/ratescape/d06-sl.webp`,
      en: `${RAXDEV_BASE}assets/products/ratescape/d06-en.webp`,
    },
    caption: {
      sl: 'Projektorski način za šole: celoten razred glasuje o odločitvi',
      en: 'Projector mode for schools: the whole class votes on each decision',
    },
    tag: { sl: 'Za razred', en: 'Classroom' },
  },
  {
    id: 'm01',
    device: 'mobile',
    src: {
      sl: `${RAXDEV_BASE}assets/products/ratescape/m01-sl.webp`,
      en: `${RAXDEV_BASE}assets/products/ratescape/m01-en.webp`,
    },
    caption: {
      sl: 'Začetni zaslon na telefonu',
      en: 'Start screen on a phone',
    },
    tag: { sl: 'Telefon', en: 'Mobile' },
  },
  {
    id: 'm02',
    device: 'mobile',
    src: {
      sl: `${RAXDEV_BASE}assets/products/ratescape/m02-sl.webp`,
      en: `${RAXDEV_BASE}assets/products/ratescape/m02-en.webp`,
    },
    caption: {
      sl: 'Odločitev o naložbi s Trenerjem in kratko lekcijo',
      en: 'Investment decision with the Coach and a short lesson',
    },
    tag: { sl: 'Trener & lekcija', en: 'Coach' },
  },
  {
    id: 'm03',
    device: 'mobile',
    src: {
      sl: `${RAXDEV_BASE}assets/products/ratescape/m03-sl.webp`,
      en: `${RAXDEV_BASE}assets/products/ratescape/m03-en.webp`,
    },
    caption: {
      sl: 'Pladenj z gotovino, merilnik pobega in tok denarja',
      en: 'Cash tray, escape meter, and live cash flow',
    },
    tag: { sl: 'Denarni tok', en: 'Cash Flow' },
  },
  {
    id: 'm04',
    device: 'mobile',
    src: {
      sl: `${RAXDEV_BASE}assets/products/ratescape/m04-sl.webp`,
      en: `${RAXDEV_BASE}assets/products/ratescape/m04-en.webp`,
    },
    caption: {
      sl: 'Pobeg v Krog svobode z izbranim vozilom',
      en: 'Escape to the Freedom Ring in your chosen vehicle',
    },
    tag: { sl: 'Krog svobode', en: 'Freedom Ring' },
  },
  {
    id: 'm05',
    device: 'mobile',
    src: {
      sl: `${RAXDEV_BASE}assets/products/ratescape/m05-sl.webp`,
      en: `${RAXDEV_BASE}assets/products/ratescape/m05-en.webp`,
    },
    caption: {
      sl: 'Album znanja s 27 karticami',
      en: 'Knowledge Album with 27 cards',
    },
    tag: { sl: '27 kartic', en: '27 Cards' },
  },
  {
    id: 'm06',
    device: 'mobile',
    src: {
      sl: `${RAXDEV_BASE}assets/products/ratescape/m06-sl.webp`,
      en: `${RAXDEV_BASE}assets/products/ratescape/m06-en.webp`,
    },
    caption: {
      sl: 'Za učitelje: 16-urni učni načrt in igra v razredu',
      en: 'For teachers: 16-lesson plan and classroom mode',
    },
    tag: { sl: 'Za učitelje', en: 'Teachers' },
  },
];
