import type { Lang } from './knowledgeAlbum';

/**
 * RAXDEV economy (mRX · RX · 💎). Shop, exchange and purchases live in the shared /assets/rx-cloud/rx-shop.js.
 * Prices must equal the rows in rx_shop_items (app 'ratescape-academy'). For ages 10+: looks only, no "buy diamonds"
 * button, and everything that costs CashCoins or is free stays that way.
 * The key must not start with "ratescape-": that prefix belongs to the board game's own cloud save.
 */
export const RX_KEY = 'academy_rx1';

interface ShopItem {
  id: string;
  gem: number;
  once?: boolean;
  days?: number;
  toggle?: boolean;
  icon: string;
  t: Record<Lang, [string, string]>;
  wait?: Record<Lang, string>;
  ready?: () => true | string;
  give?: () => void;
}
interface ShopApi {
  open: (view?: string) => void;
  earn: (n: number) => number;
  active: (id: string) => boolean;
  big: (id: string) => void;
}
interface ShopLib {
  init: (options: Record<string, unknown> & { items: ShopItem[] }) => ShopApi;
  cloudSeen: (key: string, snap: Record<string, string>) => void;
  cloudJoin: (key: string, cloud: Record<string, string>, local: Record<string, string>) => Record<string, string>;
  reread: (key: string) => void;
}
declare global {
  interface Window {
    RXShop?: ShopLib;
    RX_ECONOMY_APP?: Record<Lang, string[]>;
    RX_WALLET_SRC?: string;
    RX_TEST?: unknown;
  }
}

export interface RxLooks {
  ready: boolean;
  glasses: boolean;
  emerald: boolean;
}
interface Host {
  toast: (text: string) => void;
  lostStreak: () => number;
  restoreStreak: () => void;
  onLooks: (looks: RxLooks) => void;
}

const svg = (body: string) => `<svg viewBox="0 0 54 54">${body}</svg>`;
const lang = (): Lang => (document.documentElement.lang === 'en' ? 'en' : 'sl');
let shop: ShopApi | null = null;
let host: Host | null = null;

export const getLooks = (): RxLooks => ({
  ready: Boolean(shop),
  glasses: Boolean(shop?.active('ocala')),
  emerald: Boolean(shop?.active('smaragdna_tema')),
});
const tell = () => host?.onLooks(getLooks());

export function setRxHost(next: Host | null): void {
  host = next;
  tell();
}

export function initRxShop(): void {
  if (shop || !window.RXShop) return;
  window.RX_ECONOMY_APP = {
    sl: [
      'mRX zaslužiš z opravljenim modulom, dnevnim izzivom, finančnim IQ testom in novo kartico v albumu.',
      'Vsi moduli, kalkulatorji in tvoji podatki so vedno brezplačni. CashCoini ostanejo ločeni.',
      'Sončna očala so brezplačna po 7 dneh uporabe, smaragdna tema po 14.',
      'Za vseh 5 opravljenih modulov dobiš 10 💎.',
    ],
    en: [
      'You earn mRX for a passed module, the daily challenge, the financial IQ test and every new album card.',
      'All modules, calculators and your data are always free. CashCoins stay separate.',
      'Sunglasses are free after 7 days of use, the emerald theme after 14.',
      'Passing all 5 modules gives you 10 💎.',
    ],
  };
  try {
    shop = window.RXShop.init({
      app: 'ratescape-academy',
      key: RX_KEY,
      lang,
      noBuy: true,
      walletSrc: window.RX_WALLET_SRC,
      test: window.RX_TEST,
      toast: (text: string) => host?.toast(text),
      onChange: tell,
      theme: { bg: '#f4efe4', head: '#dcefe4', card: '#fffdf8', dim: '#ede5d4', ink: '#161a17', soft: '#5b625d', acc: '#14875b', acci: '#ffffff', accd: '#0b5c3d', ok: '#0f6e49' },
      items: [
        {
          id: 'resi_niz',
          gem: 1,
          icon: svg('<path d="M28 5c3 9 14 13 14 27a15 15 0 0 1-30 0c0-7 4-11 7-14 1 4 3 6 5 6 1-6 0-12 4-19z" fill="#e8700e"/><path d="M27 26c2 5 7 7 7 13a7 7 0 0 1-14 0c0-5 5-7 7-13z" fill="#ffd76a"/>'),
          t: {
            sl: ['Reši niz dni', 'Prekinjen niz se nadaljuje, kot da nisi izpustil dneva.'],
            en: ['Save your day streak', 'A broken streak goes on as if you never missed a day.'],
          },
          wait: { sl: 'nov niz gradiš z vsakim obiskom', en: 'every visit builds a new streak' },
          ready: () => (host?.lostStreak() ?? 0) >= 2 || (lang() === 'sl' ? 'Tvoj niz ni prekinjen.' : 'Your streak isn’t broken.'),
          give: () => {
            if (!host) throw new Error('not ready');
            host.restoreStreak();
          },
        },
        {
          id: 'ocala',
          gem: 3,
          once: true,
          days: 7,
          toggle: true,
          icon: svg('<path d="M5 22h44" stroke="#161a17" stroke-width="4" stroke-linecap="round"/><path d="M7 22h17v5a8.500 8.500 0 0 1-17 0zM30 22h17v5a8.500 8.500 0 0 1-17 0z" fill="#161a17"/><path d="M11 25l5 0M34 25l5 0" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".7"/>'),
          t: {
            sl: ['Sončna očala za miško', 'Tvoja miška v akademiji nosi kul sončna očala.'],
            en: ['Sunglasses for your mouse', 'Your academy mouse wears cool sunglasses.'],
          },
        },
        {
          id: 'smaragdna_tema',
          gem: 4,
          once: true,
          days: 14,
          toggle: true,
          icon: svg('<path d="M16 8h22l10 13-21 26L6 21z" fill="#16a066"/><path d="M6 21h42M16 8l11 39L38 8M16 8l3 13M38 8l-3 13" stroke="#d6f5e6" stroke-width="2" fill="none" opacity=".8"/>'),
          t: {
            sl: ['Smaragdna tema', 'Cela akademija v smaragdno zelenih odtenkih.'],
            en: ['Emerald theme', 'The whole academy in emerald green tones.'],
          },
        },
      ],
    });
    tell();
  } catch (error) {
    shop = null;
    console.warn('RXShop', error);
  }
}

export const openRxShop = (): void => shop?.open('shop');
/** The shared module caps earning at 3,000 mRX an hour. */
export const rxEarn = {
  iqTest: () => shop?.earn(150),
  module: () => shop?.earn(500),
  challenge: () => shop?.earn(150),
  cards: (count: number) => count > 0 && shop?.earn(40 * count),
  allModules: () => shop?.big('akademija'),
};
