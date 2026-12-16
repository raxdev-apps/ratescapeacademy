import type { Lang } from './knowledgeAlbum';
import bundleBoxImg from '../assets/images/ratescape_academy_bundle_box_1797438933973.jpg';
import appIconImg from '../assets/images/ratescape_academy_app_icon_1797438935615.jpg';

const BASE = 'https://raxdev-apps.github.io/assets/products/ratescape';

export interface GalleryShot {
  id: string;
  device: 'desktop' | 'mobile' | 'bundle';
  src: Record<Lang, string>;
  caption: Record<Lang, string>;
  tag: Record<Lang, string>;
}

export const ACADEMY_PROMO_MEDIA = {
  bundleBox: bundleBoxImg,
  appIcon: appIconImg,
};

export const RATESCAPE_MEDIA = {
  keyart: {
    sl: `${BASE}/keyart-sl.webp`,
    en: `${BASE}/keyart-en.webp`,
  },
  bundleBox: {
    sl: bundleBoxImg,
    en: bundleBoxImg,
  },
  appIcon: appIconImg,
  productPage: 'https://raxdev-apps.github.io/izdelki/ratescape/',
  liveGameUrl: 'https://raxdev-apps.github.io/igre/ratescape/',
};

export const RATESCAPE_GALLERY: GalleryShot[] = [
  {
    id: 'b01',
    device: 'bundle',
    src: { sl: bundleBoxImg, en: bundleBoxImg },
    caption: {
      sl: 'Paket RATESCAPE + Academy: zbirateljska škatla in digitalna finančna akademija',
      en: 'RATESCAPE + Academy Bundle: collector box & digital financial academy',
    },
    tag: { sl: 'Paket', en: 'Bundle' },
  },
  {
    id: 'b02',
    device: 'bundle',
    src: { sl: appIconImg, en: appIconImg },
    caption: {
      sl: 'Uradna ikona Ratescape Academy z dvojnim krogom svobode in figurico miške',
      en: 'Official Ratescape Academy app badge with dual Freedom Rings and mouse figurine',
    },
    tag: { sl: 'Ikona', en: 'Icon' },
  },
  {
    id: 'd01',
    device: 'desktop',
    src: { sl: `${BASE}/d01-sl.webp`, en: `${BASE}/d01-en.webp` },
    caption: {
      sl: 'Na mizi ali na zaslonu: škatla in igra na vseh napravah',
      en: 'On the table or on screen: the box and the game on every device',
    },
    tag: { sl: 'Računalnik', en: 'Desktop' },
  },
  {
    id: 'd02',
    device: 'desktop',
    src: { sl: `${BASE}/d02-sl.webp`, en: `${BASE}/d02-en.webp` },
    caption: {
      sl: 'Sedem igralnih tabel, ena finančna igra',
      en: 'Seven visual boards, one game',
    },
    tag: { sl: 'Table', en: 'Boards' },
  },
  {
    id: 'd03',
    device: 'desktop',
    src: { sl: `${BASE}/d03-sl.webp`, en: `${BASE}/d03-en.webp` },
    caption: {
      sl: 'Začetni zaslon igre na računalniku',
      en: 'Start screen on a computer',
    },
    tag: { sl: 'Vstop', en: 'Lobby' },
  },
  {
    id: 'd04',
    device: 'desktop',
    src: { sl: `${BASE}/d04-sl.webp`, en: `${BASE}/d04-en.webp` },
    caption: {
      sl: 'Igralna plošča, denarni tok in bilanca v realnem času',
      en: 'Board and live money mat on desktop & tablet',
    },
    tag: { sl: 'Plošča', en: 'Board' },
  },
  {
    id: 'd05',
    device: 'desktop',
    src: { sl: `${BASE}/d05-sl.webp`, en: `${BASE}/d05-en.webp` },
    caption: {
      sl: 'Karta podjetja: vodi sam ali najemi vodjo za pasivni tok',
      en: 'Business card: run it yourself or hire a manager for passive income',
    },
    tag: { sl: 'Priložnosti', en: 'Deals' },
  },
  {
    id: 'd06',
    device: 'desktop',
    src: { sl: `${BASE}/d06-sl.webp`, en: `${BASE}/d06-en.webp` },
    caption: {
      sl: 'Projektorski način za šole: cel razred glasuje o odločitvi',
      en: 'Classroom projector mode: the whole class votes together',
    },
    tag: { sl: 'Razred', en: 'Classroom' },
  },
  {
    id: 'm01',
    device: 'mobile',
    src: { sl: `${BASE}/m01-sl.webp`, en: `${BASE}/m01-en.webp` },
    caption: {
      sl: 'Začetni zaslon na telefonu',
      en: 'Start screen on a phone',
    },
    tag: { sl: 'Telefon', en: 'Phone' },
  },
  {
    id: 'm02',
    device: 'mobile',
    src: { sl: `${BASE}/m02-sl.webp`, en: `${BASE}/m02-en.webp` },
    caption: {
      sl: 'Odločitev o naložbi s Trenerjem in kratko lekcijo',
      en: 'Investment decision with Coach guidance and lesson',
    },
    tag: { sl: 'Trener', en: 'Coach' },
  },
  {
    id: 'm03',
    device: 'mobile',
    src: { sl: `${BASE}/m03-sl.webp`, en: `${BASE}/m03-en.webp` },
    caption: {
      sl: 'Pladenj z gotovino, merilnik pobega in tok denarja',
      en: 'Cash tray, escape meter and monthly cash flow',
    },
    tag: { sl: 'Tok denarja', en: 'Cash Flow' },
  },
  {
    id: 'm04',
    device: 'mobile',
    src: { sl: `${BASE}/m04-sl.webp`, en: `${BASE}/m04-en.webp` },
    caption: {
      sl: 'Pobeg v zlati Krog svobode z izbranim vozilom',
      en: 'Escape into the golden Freedom Ring in your vehicle',
    },
    tag: { sl: 'Svoboda', en: 'Freedom' },
  },
  {
    id: 'm05',
    device: 'mobile',
    src: { sl: `${BASE}/m05-sl.webp`, en: `${BASE}/m05-en.webp` },
    caption: {
      sl: 'Album znanja z vsemi 27 karticami (sinhroniziran z Akademijo)',
      en: 'Knowledge Album with all 27 cards synced with Academy',
    },
    tag: { sl: '27 kartic', en: '27 Cards' },
  },
  {
    id: 'm06',
    device: 'mobile',
    src: { sl: `${BASE}/m06-sl.webp`, en: `${BASE}/m06-en.webp` },
    caption: {
      sl: 'Učiteljski pogled: kratka igra in skupna šolska koda',
      en: 'Teacher view: quick classroom match & shared code',
    },
    tag: { sl: 'Učitelji', en: 'Teachers' },
  },
];

/**
 * Ready-to-paste RAXDEV catalog.json entry for /izdelki/ratescape-academy/
 */
export const RAXDEV_ACADEMY_CATALOG_ENTRY = {
  id: 'ratescape-academy',
  name: 'Ratescape Academy',
  initials: 'RA',
  category: 'programi',
  type: 'app',
  status: 'live',
  version: '2.0.0',
  path: '/ratescapeacademy/',
  added: '2026-12-16',
  desc: {
    sl: 'Finančna akademija in interaktivni spremljevalec družabne igre RATESCAPE — sledilnik denarnega toka, šola vlaganja, Laboratorij ROI, 27 kartic znanja in simulator svobode.',
    en: 'Financial literacy academy and interactive companion to the RATESCAPE board game — cash-flow dashboard, money school, Deal ROI lab, 27 synced knowledge cards, and Freedom Date simulator.',
  },
  screens: {
    desktop: 'assets/products/ratescape-academy/keyart.jpg',
    mobile: 'assets/products/ratescape/m03-sl.webp',
  },
  accent: '#14875B',
  tint: '#12241B',
  cover: {
    sl: 'assets/products/ratescape-academy/keyart.jpg',
    en: 'assets/products/ratescape-academy/keyart.jpg',
  },
  icon: 'assets/icons/apps/ratescape-academy.jpg',
  page: {
    keyart: {
      sl: 'assets/products/ratescape-academy/keyart.jpg',
      en: 'assets/products/ratescape-academy/keyart.jpg',
    },
    tagline: {
      sl: 'Paket RATESCAPE + Academy: od prve plače do finančne svobode.',
      en: 'The RATESCAPE + Academy Bundle: from paycheck to financial freedom.',
    },
    about: {
      sl: [
        'Ratescape Academy je celovita izobraževalna spletna aplikacija, zasnovana kot neposreden dodatek in učni pospeševalnik za družabno igro RATESCAPE (10+). Povezuje zabavno mehaniko Podganje dirke in Kroga svobode z resničnimi osebnimi financami.',
        'Uporabniki v enem okolju vodijo svoj osebni mesečni denarni tok, rešujejo 5 interaktivnih modulov z izračuni Cash-on-Cash ROI, zbirajo vseh 27 kartic Albuma znanja (dvosmerno povezanih z igro), merijo svoj datum finančne svobode ter igrajo igro RATESCAPE neposredno v celozaslonskem načinu ob mirni meditativni glasbi.',
      ],
      en: [
        'Ratescape Academy is an interactive financial education web app designed as the official learning companion and accelerator to the RATESCAPE board game (10+). It translates Rat Race and Freedom Ring mechanics directly into real-life money clarity.',
        'Learners track real monthly cash flow, master 5 practical modules with a live Deal ROI Lab, collect all 27 Knowledge Album cards (synced two-way with the board game), project their Freedom Date, and launch full-screen RATESCAPE sessions backed by calm meditative focus music and unified RAXDEV Google sync.',
      ],
    },
    features: [
      {
        icon: 'flow',
        t: { sl: 'Osebna plošča bega & Tok denarja', en: 'Escape Dashboard & Cash-Flow Map' },
        d: {
          sl: 'Dvojni merilnik bega (100 %) in Ocene svobode (3× stroški), 6-mesečni grafikon ter ločevanje sredstev od razvad.',
          en: 'Dual-ring Rat Race Escape (100%) and Freedom Score (3× expenses) gauge, 6-month chart, and asset-vs-liability tracking.',
        },
      },
      {
        icon: 'deal',
        t: { sl: '5 modulov & Laboratorij priložnosti', en: '5 Modules & Live Deal ROI Lab' },
        d: {
          sl: 'Praktični kvizi in interaktivni kalkulator Cash-on-Cash donosa za nepremičnine, podjetja, dividende in projekte.',
          en: 'Scenario quizzes plus an interactive Cash-on-Cash return lab across real estate, businesses, dividends, and projects.',
        },
      },
      {
        icon: 'star',
        t: { sl: 'Sinhroniziran Album 27 kartic', en: '27-Card Synced Knowledge Album' },
        d: {
          sl: 'Kartice, odklenjene v šoli ali med igro RATESCAPE, se takoj prikažejo v obeh aplikacijah.',
          en: 'Cards unlocked in Academy lessons or during a RATESCAPE board match stay synced across both.',
        },
      },
      {
        icon: 'globe',
        t: { sl: 'Celozaslonska igra + Gospodarska ura', en: 'Full-Screen Game & Economy Clock' },
        d: {
          sl: 'Zaženi RATESCAPE v2 neposredno čez cel zaslon in preuči vseh 5 faz gospodarskega cikla.',
          en: 'Launch live RATESCAPE v2 full-screen inside the Academy and explore all 5 Economy Clock phases.',
        },
      },
      {
        icon: 'monitor',
        t: { sl: 'Mirna meditativna glasba & Fokus', en: 'Calm Meditative Audio & Focus Timer' },
        d: {
          sl: 'Tri zvočne kulise (Miren fokus, Jutranji zen, Večerni tok) z vgrajenim 25-minutnim časovnikom učenja.',
          en: 'Three procedural ambient soundscapes paired with a built-in 25-minute study focus timer.',
        },
      },
      {
        icon: 'users',
        t: { sl: 'Enotni RAXDEV račun & Učiteljski vodič', en: 'Unified RAXDEV Cloud & Teacher Guide' },
        d: {
          sl: 'Enotna prijava z Google računom prek RAXDEV oblaka ter pripravljen načrt za 45-minutno šolsko uro.',
          en: 'One-click unified RAXDEV Google sync plus a structured 45-minute classroom lesson plan.',
        },
      },
    ],
    facts: [
      { k: { sl: 'Vrsta', en: 'Type' }, v: { sl: 'Finančna akademija & Paket', en: 'Finance Academy & Bundle' } },
      { k: { sl: 'Starost', en: 'Age' }, v: { sl: '10+ · Družine in šole', en: '10+ · Families & Schools' } },
      { k: { sl: 'Vsebina', en: 'Contents' }, v: { sl: '5 modulov · ROI Lab · 27 kartic · Igra', en: '5 Modules · ROI Lab · 27 Cards · Game' } },
      { k: { sl: 'Račun', en: 'Account' }, v: { sl: 'RAXDEV Google Oblak', en: 'RAXDEV Google Cloud' } },
      { k: { sl: 'Jezika', en: 'Languages' }, v: { sl: 'SL · EN', en: 'SL · EN' } },
    ],
    gallery: [
      {
        src: {
          sl: 'assets/products/ratescape-academy/keyart.jpg',
          en: 'assets/products/ratescape-academy/keyart.jpg',
        },
        device: 'desktop',
        cap: {
          sl: 'Paket RATESCAPE + Academy: zbirateljska škatla in digitalna akademija',
          en: 'RATESCAPE + Academy Bundle: collector box & digital academy',
        },
      },
      {
        src: {
          sl: 'assets/products/ratescape/d04-sl.webp',
          en: 'assets/products/ratescape/d04-en.webp',
        },
        device: 'desktop',
        cap: {
          sl: 'Igralna plošča, denarni tok in bilanca v realnem času',
          en: 'Board and live money mat on desktop & tablet',
        },
      },
      {
        src: {
          sl: 'assets/products/ratescape/d06-sl.webp',
          en: 'assets/products/ratescape/d06-en.webp',
        },
        device: 'desktop',
        cap: {
          sl: 'Projektorski način za šole in 45-minutno učno uro',
          en: 'Classroom projector mode for 45-minute lessons',
        },
      },
      {
        src: {
          sl: 'assets/products/ratescape/m03-sl.webp',
          en: 'assets/products/ratescape/m03-en.webp',
        },
        device: 'mobile',
        cap: {
          sl: 'Pladenj z gotovino, merilnik bega in tok denarja',
          en: 'Cash tray, escape meter and monthly cash flow',
        },
      },
      {
        src: {
          sl: 'assets/products/ratescape/m05-sl.webp',
          en: 'assets/products/ratescape/m05-en.webp',
        },
        device: 'mobile',
        cap: {
          sl: 'Album znanja z vsemi 27 karticami (sinhroniziran z Akademijo)',
          en: 'Knowledge Album with all 27 cards synced with Academy',
        },
      },
    ],
  },
};

export const RAXDEV_ACADEMY_PRODUCT_HTML = `<!DOCTYPE html><html lang="sl"><head><meta charset="utf-8"><base href="../../"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Ratescape Academy · RAXDEV</title><script>try{var T=JSON.parse(sessionStorage.getItem('rx_theme')||'null');document.documentElement.dataset.theme=['dark','light','orange','green'].indexOf(T)>-1?T:'dark'}catch(e){document.documentElement.dataset.theme='dark'}</script><meta name="description" content="Finančna akademija in spremljevalec družabne igre RATESCAPE – od prve plače do finančne svobode."><meta name="theme-color" content="#14110F"><meta name="color-scheme" content="dark"><link rel="canonical" href="https://raxdev-apps.github.io/izdelki/ratescape-academy/"><meta property="og:type" content="website"><meta property="og:site_name" content="RAXDEV"><meta property="og:title" content="Ratescape Academy · RAXDEV"><meta property="og:description" content="Finančna akademija in spremljevalec družabne igre RATESCAPE – od prve plače do finančne svobode."><meta property="og:url" content="https://raxdev-apps.github.io/izdelki/ratescape-academy/"><link rel="icon" href="assets/icons/rx.svg" type="image/svg+xml"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap"><link rel="stylesheet" href="assets/css/main.css?v=20261213c"><script>try{var v=JSON.parse(localStorage.getItem('rx_view')||'null');document.documentElement.dataset.view=v==='mobile'||v==='desktop'?v:(innerWidth<700?'mobile':'desktop')}catch(e){document.documentElement.dataset.view='desktop'}</script><script type="module" src="assets/js/product.js"></script></head><body data-product="ratescape-academy"><a class="skip" href="#vsebina" data-i18n="skip">Preskočite na vsebino</a><header class="topbar" id="topbar"><div class="wrap topbar-in"><a href="./" class="brand" data-i18n-attr="aria-label:nav.home" aria-label="RAXDEV, na začetek"><svg class="rx" width="48" height="32" viewBox="0 0 48 32" aria-hidden="true"><use href="#rx-logo"/></svg><span class="brand-name">RAXDEV</span></a><nav class="nav" id="nav" data-i18n-attr="aria-label:nav.main" aria-label="Glavna navigacija"><a href="#projekti" data-i18n="nav.projects">Projekti</a><a href="#storitve" data-i18n="nav.services">Storitve</a><a href="#kako" data-i18n="nav.how">Kako naročite</a><a href="#o-nas" data-i18n="nav.about">O nas</a><a href="#kontakt" data-i18n="nav.contact">Kontakt</a><div class="nav-extra"><div class="theme-sw" role="group" data-i18n-attr="aria-label:theme.label" aria-label="Barvna tema"><button type="button" data-theme-set="dark" style="--sw:#1C1815" data-i18n-attr="aria-label:theme.dark;title:theme.dark" aria-label="Temna" title="Temna" aria-pressed="true"></button><button type="button" data-theme-set="light" style="--sw:#F7F3EE" data-i18n-attr="aria-label:theme.light;title:theme.light" aria-label="Svetla" title="Svetla" aria-pressed="false"></button><button type="button" data-theme-set="orange" style="--sw:#FF9A3C" data-i18n-attr="aria-label:theme.orange;title:theme.orange" aria-label="Oranžna" title="Oranžna" aria-pressed="false"></button><button type="button" data-theme-set="green" style="--sw:#4FD69C" data-i18n-attr="aria-label:theme.green;title:theme.green" aria-label="Zelena" title="Zelena" aria-pressed="false"></button></div><div class="lang" role="group" data-i18n-attr="aria-label:lang.label" aria-label="Jezik"><button type="button" data-lang="sl" aria-pressed="true">SL</button><button type="button" data-lang="en" aria-pressed="false">EN</button></div><button type="button" class="btn-google" data-action="login" data-i18n-attr="aria-label:cta.login" aria-label="Prijava z Google"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg><span data-i18n="cta.login">Prijava z Google</span></button><a href="#kontakt" class="btn btn-primary" data-i18n="cta.order">Naročite projekt</a></div></nav><button type="button" class="icon-btn music-btn" id="music-btn" aria-pressed="false" data-i18n-attr="aria-label:music.on;title:music.title" aria-label="Vklopite glasbo" title="Glasba"><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span><span class="slash" aria-hidden="true"></span></button><button type="button" class="menu-btn" id="menu-btn" aria-controls="nav" aria-expanded="false" data-i18n-attr="aria-label:nav.menu" aria-label="Odprite meni"><span></span><span></span><span></span></button></div></header><main id="vsebina" class="product"><noscript><section class="wrap section"><h1>Ratescape Academy</h1><p>Finančna akademija in spremljevalec družabne igre RATESCAPE – od prve plače do finančne svobode.</p></section></noscript></main><footer class="footer"><div class="wrap footer-in"><span>© <span id="year">2026</span> RAXDEV · <span data-i18n="footer.rights">Vse pravice pridržane.</span> · <span class="mono"><span data-i18n="footer.version">verzija</span> <span id="site-version">2.0.1</span></span></span><nav class="footer-nav"><a href="zasebnost.html" data-i18n="footer.privacy">Politika zasebnosti</a><a href="pravice.html" data-i18n="footer.legal">Avtorske pravice</a><a href="izdelki/ratescape-academy/#vsebina" data-i18n="footer.top">Na vrh</a></nav></div></footer></body></html>`;
