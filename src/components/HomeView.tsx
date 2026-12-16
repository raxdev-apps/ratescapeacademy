import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Gamepad2,
  Maximize2,
  Monitor,
  Play,
  RotateCcw,
  Smartphone,
  Sparkles,
  TrendingUp,
  Wallet,
  X,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import { QUICK_IQ_QUIZ } from '../data/curriculum';
import { RATESCAPE_GALLERY, RATESCAPE_MEDIA, type GalleryShot } from '../data/gameGallery';
import { UI_TEXT, formatEUR } from '../data/i18n';
import type { Lang, RatescapeActiveSave, RatescapeGameProgress } from '../data/knowledgeAlbum';
import type { RXAccountSnapshot } from '../data/rxCloud';
import type { AcademyState } from '../data/store';
import { DualRingGauge, MouseMascot, type MouseMood } from './BrandVisuals';

interface HomeViewProps {
  state: AcademyState;
  rxAccount: RXAccountSnapshot;
  authBusy: boolean;
  gameProgress: RatescapeGameProgress;
  activeSave: RatescapeActiveSave | null;
  metrics: {
    income: number;
    spending: number;
    passive: number;
    netFlow: number;
    escapePct: number;
    freedomScore: number;
  };
  onNavigate: (tab: 'home' | 'dashboard' | 'school' | 'store' | 'game' | 'showcase') => void;
  onGoogleSignIn: () => void;
  onCompleteIQQuiz: (score: number, total: number) => void;
  onSaveBaseline: (income: number, costs: number, passive: number) => void;
}

interface BoardTourTile {
  id: 'payday' | 'deal' | 'clock' | 'freedom';
  num: string;
  color: string;
  mood: MouseMood;
  accent: 'green' | 'gold' | 'orange';
  title: Record<Lang, string>;
  boardRule: Record<Lang, string>;
  formula: Record<Lang, string>;
  realLife: Record<Lang, string>;
  cta: Record<Lang, string>;
  target: 'dashboard' | 'school' | 'game' | 'store';
}

const BOARD_TOUR_TILES: BoardTourTile[] = [
  {
    id: 'payday',
    num: '01',
    color: '#16A066',
    mood: 'focused',
    accent: 'green',
    title: { sl: 'Plačilni dan', en: 'Payday Tile' },
    boardRule: {
      sl: 'Vsakič ko prečkaš Plačilni dan, prejmeš plačo + pasivni dohodek in odšteješ stroške. Beg uspe, ko pasivni tok preseže stroške na 2 zaporedna Plačilna dneva.',
      en: 'Crossing Payday pays salary + passive income minus expenses. You escape once passive flow exceeds expenses on 2 consecutive Paydays.',
    },
    formula: {
      sl: 'Prosti tok = Plača + Pasivni − Stroški',
      en: 'Net Cash Flow = Salary + Passive − Expenses',
    },
    realLife: {
      sl: 'Preslikaj svoj resnični mesečni tok na Osebno ploščo bega in poglej svoj natančen odstotek pokritja stroškov.',
      en: 'Mirror your real monthly cash flow in the Escape Dashboard and see your exact expense coverage percentage.',
    },
    cta: { sl: 'Odpri Osebno ploščo', en: 'Open Escape Dashboard' },
    target: 'dashboard',
  },
  {
    id: 'deal',
    num: '02',
    color: '#2B63C9',
    mood: 'happy',
    accent: 'green',
    title: { sl: 'Priložnost & ROI', en: 'Opportunity & ROI' },
    boardRule: {
      sl: 'Na plošči izbiraš med nepremičninami, podjetji, borzo in lastnimi projekti. Dobri igralci nikoli ne ugibajo — vedno izračunajo Cash-on-Cash donos.',
      en: 'On the board you pick between real estate, businesses, stocks, and projects. Top players never guess — they check Cash-on-Cash ROI first.',
    },
    formula: {
      sl: 'Letni ROI = (Mesečni tok × 12) ÷ Polog',
      en: 'Annual ROI = (Monthly Flow × 12) ÷ Down Payment',
    },
    realLife: {
      sl: 'V Finančni šoli preizkusi interaktivni Laboratorij priložnosti in takoj odkleni kartice za svoj Album znanja.',
      en: 'Test real deals inside the Money School ROI Lab and unlock matching Knowledge Album cards automatically.',
    },
    cta: { sl: 'Preizkusi ROI Laboratorij', en: 'Try Deal ROI Lab' },
    target: 'school',
  },
  {
    id: 'clock',
    num: '03',
    color: '#E8700E',
    mood: 'focused',
    accent: 'orange',
    title: { sl: 'Gospodarska ura', en: 'Economy Clock' },
    boardRule: {
      sl: 'Ura se vrti skozi 5 faz: Razcvet → Normala → Opozorilo → Zlom → Okrevanje. Faza Opozorilo te opozori 1 krog pred Zlomom — takrat prihrani gotovino!',
      en: 'The clock cycles through 5 phases: Boom → Normal → Warning → Crash → Recovery. Warning alerts you 1 round before Crash — build cash then!',
    },
    formula: {
      sl: 'Opozorilo = zadrži gotovino · Zlom = kupuj ugodno',
      en: 'Warning = hold cash · Crash = buy discounted assets',
    },
    realLife: {
      sl: 'Obrni interaktivno Gospodarsko uro in preveri zmagovalne poteze, preden zaženeš pravo igro RATESCAPE.',
      en: 'Spin the interactive Economy Clock and study winning tactics before launching live RATESCAPE.',
    },
    cta: { sl: 'Odpri Gospodarsko uro', en: 'Explore Economy Clock' },
    target: 'game',
  },
  {
    id: 'freedom',
    num: '04',
    color: '#C8900A',
    mood: 'freedom',
    accent: 'gold',
    title: { sl: 'Krog svobode', en: 'Freedom Ring' },
    boardRule: {
      sl: 'Ko pobegneš iz Podganje dirke, vstopiš na 16 zlatih polj. Zlati plačilni dan izplača 12× tvojega toka — zmagaš pri Oceni svobode 100 ali nakupu Sanj!',
      en: 'Escape the Rat Race to enter the 16 golden tiles. Freedom Payday pays 12× cash flow — win at Freedom Score 100 or by buying your Dream!',
    },
    formula: {
      sl: 'Ocena svobode 100 ⇔ Pasivni tok ≥ 3× Stroški',
      en: 'Freedom Score 100 ⇔ Passive Income ≥ 3× Expenses',
    },
    realLife: {
      sl: 'Izračunaj svoj datum finančne svobode v Simulatorju obrestnega obrestovanja in spremljaj, kdaj pasivni tok preseže stroške.',
      en: 'Project your personal Freedom Date in the Compound Simulator and watch the crossover year glow live.',
    },
    cta: { sl: 'Odpri Simulator svobode', en: 'Open Freedom Simulator' },
    target: 'store',
  },
];

export const HomeView: React.FC<HomeViewProps> = ({
  state,
  rxAccount,
  authBusy,
  gameProgress,
  activeSave,
  metrics,
  onNavigate,
  onGoogleSignIn,
  onCompleteIQQuiz,
  onSaveBaseline,
}) => {
  const lang: Lang = state.lang;
  const sl = lang === 'sl';
  const signedIn = Boolean(rxAccount.user);

  // Interactive Hero 3D tilt & showcase slide
  const [heroTilt, setHeroTilt] = useState({ rx: 0, ry: 0 });
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);

  // Interactive 4-tile RATESCAPE Mini-Board Tour
  const [activeTileId, setActiveTileId] = useState<BoardTourTile['id']>('payday');

  // Screenshot gallery filter & keyboard-navigable lightbox
  const [galleryDevice, setGalleryDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [lightboxShot, setLightboxShot] = useState<GalleryShot | null>(null);

  // 60-second Financial IQ Quiz state
  const [quizStep, setQuizStep] = useState<'idle' | 'playing' | 'done'>('idle');
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  // Baseline calculator inputs
  const [baseIncome, setBaseIncome] = useState(String(state.baseline.monthlyIncome));
  const [baseCosts, setBaseCosts] = useState(String(state.baseline.monthlyCosts));
  const [basePassive, setBasePassive] = useState(String(state.baseline.monthlyPassive));

  const parsedCosts = Math.max(1, Number(baseCosts) || 0);
  const parsedPassive = Math.max(0, Number(basePassive) || 0);
  const parsedIncome = Math.max(0, Number(baseIncome) || 0);
  const previewEscape = Math.min(100, Math.round((parsedPassive / parsedCosts) * 100));
  const previewFreedom = Math.min(100, Math.round((parsedPassive / (parsedCosts * 3)) * 100));

  const unlockedCardsCount = Object.keys(gameProgress.cards).length;
  const visibleShots = RATESCAPE_GALLERY.filter((g) => g.device === galleryDevice);
  const activeTile = BOARD_TOUR_TILES.find((t) => t.id === activeTileId) ?? BOARD_TOUR_TILES[0];

  const heroSlides = [
    {
      label: sl ? 'Paket škatla' : 'Bundle Box',
      src: RATESCAPE_MEDIA.bundleBox[lang],
      alt: sl ? 'RATESCAPE Academy zbirateljska škatla in paket' : 'RATESCAPE Academy collector bundle box',
    },
    {
      label: sl ? 'Igra v živo' : 'Live Board',
      src: RATESCAPE_MEDIA.keyart[lang],
      alt: sl ? 'RATESCAPE družabna igra' : 'RATESCAPE board game',
    },
    {
      label: sl ? 'Krog svobode' : 'Freedom Ring',
      src: RATESCAPE_GALLERY[7].src[lang],
      alt: RATESCAPE_GALLERY[7].caption[lang],
    },
  ];

  // Keyboard navigation in Lightbox (Left, Right, Escape)
  useEffect(() => {
    if (!lightboxShot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxShot(null);
        return;
      }
      const list = RATESCAPE_GALLERY.filter((g) => g.device === lightboxShot.device);
      const idx = list.findIndex((g) => g.id === lightboxShot.id);
      if (idx === -1) return;
      if (e.key === 'ArrowRight') {
        setLightboxShot(list[(idx + 1) % list.length]);
      } else if (e.key === 'ArrowLeft') {
        setLightboxShot(list[(idx - 1 + list.length) % list.length]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxShot]);

  const stepLightbox = (delta: number) => {
    if (!lightboxShot) return;
    const list = RATESCAPE_GALLERY.filter((g) => g.device === lightboxShot.device);
    const idx = list.findIndex((g) => g.id === lightboxShot.id);
    if (idx === -1) return;
    setLightboxShot(list[(idx + delta + list.length) % list.length]);
  };

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroTilt({ rx: -py * 5.5, ry: px * 6.5 });
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === QUICK_IQ_QUIZ[qIndex].correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 < QUICK_IQ_QUIZ.length) {
      setQIndex((prev) => prev + 1);
      setSelectedOpt(null);
    } else {
      setQuizStep('done');
      onCompleteIQQuiz(score, QUICK_IQ_QUIZ.length);
    }
  };

  const handleRestartQuiz = () => {
    setQuizStep('playing');
    setQIndex(0);
    setSelectedOpt(null);
    setScore(0);
  };

  const handleBaselineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveBaseline(parsedIncome, parsedCosts, parsedPassive);
  };

  const currentQ = QUICK_IQ_QUIZ[qIndex];
  const quizProgressPct =
    quizStep === 'done'
      ? 100
      : quizStep === 'playing'
        ? Math.round(((qIndex + (selectedOpt !== null ? 1 : 0)) / QUICK_IQ_QUIZ.length) * 100)
        : 0;

  const lightboxList = lightboxShot
    ? RATESCAPE_GALLERY.filter((g) => g.device === lightboxShot.device)
    : [];
  const lightboxIdx = lightboxShot
    ? lightboxList.findIndex((g) => g.id === lightboxShot.id)
    : -1;

  return (
    <div className="space-y-12">
      {/* 1. FLAGSHIP EDITORIAL LANDING HERO WITH 3D TILT STAGE & REAL RATESCAPE VISUALS */}
      <section className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-gradient-to-br from-[#F1BA3C]/22 via-[#E8700E]/12 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gradient-to-tr from-[#14875B]/16 to-transparent blur-3xl"
        />

        <div className="relative grid gap-10 lg:grid-cols-[1.04fr_1.16fr] lg:items-center">
          {/* Left Copy & Actions */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#14875B] dark:text-[#3DCB8F]">
              {UI_TEXT.home.eyebrow[lang]}
            </p>
            <h1 className="text-balance mt-3 font-display text-4xl font-bold tracking-tight text-[#161A17] sm:text-5xl sm:leading-[1.04] dark:text-[#F2EFE7]">
              {UI_TEXT.home.title[lang]}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
              {UI_TEXT.home.subtitle[lang]}
            </p>

            {/* Primary CTA Stack */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('game')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E8700E] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#E8700E]/25 transition-all hover:-translate-y-0.5 hover:bg-[#CC5F07] active:translate-y-0"
              >
                <Play className="h-4 w-4" />
                {UI_TEXT.home.ctaPlay[lang]}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('school')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#14875B] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-[#14875B]/20 transition-all hover:-translate-y-0.5 hover:bg-[#0F6E49] active:translate-y-0 dark:bg-[#2AA876] dark:text-[#0B1913] dark:hover:bg-[#3DCB8F]"
              >
                <BookOpen className="h-4 w-4" />
                {sl ? 'Odpri Finančno šolo' : 'Open Money School'}
              </button>

              {!signedIn && (
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={onGoogleSignIn}
                  title={sl ? 'Prijava z Google (RAXDEV)' : 'Sign in with Google (RAXDEV)'}
                  aria-label={sl ? 'Prijava z Google (RAXDEV)' : 'Sign in with Google (RAXDEV)'}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DDD2BC] bg-[#FFFDF8] shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md disabled:opacity-60 dark:border-[#2B3631] dark:bg-[#1E2723]"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.29v3.1A12 12 0 0 0 12 24z" />
                    <path fill="#FBBC05" d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.29a12 12 0 0 0 0 10.78l3.99-3.1z" />
                    <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l3.99 3.1c.95-2.84 3.6-4.96 6.72-4.96z" />
                  </svg>
                </button>
              )}
            </div>

            {/* Crisp Key Facts Bar (Zero pills — pure typographic authority) */}
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[#DDD2BC] pt-6 sm:grid-cols-4 dark:border-[#2B3631]">
              {[
                { k: sl ? 'Starost' : 'Ages', v: '10+' },
                { k: sl ? 'Moduli' : 'Modules', v: sl ? '5 + ROI Lab' : '5 + ROI Lab' },
                { k: sl ? 'Album znanja' : 'Album', v: sl ? '27 kartic' : '27 cards' },
                { k: sl ? 'Igranje' : 'Play Mode', v: sl ? 'Cel zaslon' : 'Full Screen' },
              ].map((fact) => (
                <div key={fact.k}>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
                    {fact.k}
                  </dt>
                  <dd className="mt-0.5 font-display text-base font-bold text-[#161A17] dark:text-[#F2EFE7]">
                    {fact.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Interactive 3D-Tilt Visual Showcase */}
          <div className="space-y-3">
            <div
              className="relative pb-6 sm:pr-7"
              onMouseMove={handleHeroMouseMove}
              onMouseLeave={() => setHeroTilt({ rx: 0, ry: 0 })}
              style={{ perspective: '1100px' }}
            >
              <div
                className="overflow-hidden rounded-2xl border border-[#DDD2BC] bg-[#141A17] shadow-2xl shadow-black/15 transition-transform duration-200 ease-out dark:border-[#2B3631] dark:shadow-black/50"
                style={{
                  transform: `rotateX(${heroTilt.rx}deg) rotateY(${heroTilt.ry}deg)`,
                }}
              >
                {/* Browser stage chrome with quick fullscreen jump */}
                <div className="flex items-center justify-between border-b border-white/10 bg-[#1A221E] px-4 py-2 text-[11px] font-semibold text-white/75">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E0452E]/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F1BA3C]/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3DCB8F]/85" />
                  </div>
                  <span className="font-mono tracking-tight">ratescape.academy</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('game')}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3DCB8F] hover:text-white"
                  >
                    <Maximize2 className="h-3 w-3" />
                    {sl ? 'Igraj' : 'Play'}
                  </button>
                </div>
                <div className="relative">
                  <img
                    src={heroSlides[heroSlideIdx].src}
                    alt={heroSlides[heroSlideIdx].alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[16/10] w-full object-cover transition-opacity duration-300"
                    loading="eager"
                  />
                  {/* Subtle authentic RATESCAPE mascot guide resting in bottom-left */}
                  <div className="pointer-events-none absolute bottom-3 left-3 hidden items-center gap-2 rounded-xl border border-white/15 bg-[#121815]/82 px-3 py-1.5 text-white backdrop-blur-md sm:flex">
                    <MouseMascot mood="happy" accent="green" size={26} />
                    <div className="text-[11px] leading-tight">
                      <div className="font-display font-bold">
                        <span className="text-[#3DCB8F]">RAT</span>
                        <span className="text-[#FF9A3D]">ESCAPE</span>
                      </div>
                      <div className="text-white/75">
                        {sl ? 'Prava igra v živo' : 'Real live board'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            {/* Overlapping Real Mobile Screenshot */}
              <div
                className="absolute right-0 -bottom-2 hidden w-36 overflow-hidden rounded-2xl border-2 border-[#FFFDF8] bg-[#141A17] shadow-2xl shadow-black/30 transition-transform duration-200 ease-out sm:block md:w-44 dark:border-[#2B3631]"
                style={{
                  transform: `translateZ(30px) rotateX(${heroTilt.rx * 0.7}deg) rotateY(${heroTilt.ry * 0.7}deg)`,
                }}
              >
                <img
                  src={RATESCAPE_GALLERY[10].src[lang]}
                  alt={RATESCAPE_GALLERY[10].caption[lang]}
                  referrerPolicy="no-referrer"
                  className="aspect-[9/19] w-full object-cover"
                  loading="eager"
                />
              </div>
            </div>

            {/* Interactive Showcase Slide Switcher + Direct Link to RAXDEV Product Subpage */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => setHeroSlideIdx(idx)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                      heroSlideIdx === idx
                        ? 'bg-[#161A17] text-white shadow-xs dark:bg-[#F2EFE7] dark:text-[#0E1311]'
                        : 'border border-[#DDD2BC] bg-[#FFFDF8] text-[#4B534E] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:bg-[#161D1A] dark:text-[#B4BEB8]'
                    }`}
                  >
                    {slide.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('showcase')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#14875B] hover:underline dark:text-[#3DCB8F]"
              >
                <span>{sl ? 'Predstavitev paketa' : 'Product Showcase'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 4-TILE RATESCAPE MINI-BOARD TOUR WITH ANIMATED AUTHENTIC MOUSE */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.3 }}
        className="surface-card rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#14875B] dark:text-[#3DCB8F]">
              {sl ? 'Interaktivni vodnik po plošči' : 'Interactive Board Mechanics'}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#161A17] sm:text-3xl dark:text-[#F2EFE7]">
              {sl ? 'Premakni miško po 4 ključnih poljih igre' : 'Move the mouse across 4 core board tiles'}
            </h2>
          </div>
          <p className="text-xs font-medium text-[#5B625D] dark:text-[#A2ACA6]">
            {sl ? 'Klikni polje za pravilo, formulo in orodje akademije' : 'Click any tile for its rule, formula & tool'}
          </p>
        </div>

        {/* 4 Tactile Board Tiles with Hopping RATESCAPE Mouse Figurine */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BOARD_TOUR_TILES.map((tile) => {
            const isSelected = tile.id === activeTileId;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => setActiveTileId(tile.id)}
                className={`group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#FFFDF8] shadow-md -translate-y-0.5 dark:bg-[#1C2622]'
                    : 'border-[#DDD2BC] bg-[#F4EFE4]/60 hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:bg-[#0E1311]/70 dark:hover:bg-[#19221E]'
                }`}
                style={
                  isSelected
                    ? {
                        borderColor: tile.color,
                        boxShadow: `0 10px 24px -12px ${tile.color}55`,
                      }
                    : undefined
                }
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="font-display text-xs font-bold tracking-wider uppercase"
                    style={{ color: tile.color }}
                  >
                    {tile.num}. {sl ? 'Polje' : 'Tile'}
                  </span>
                  <div className="flex h-11 w-10 items-center justify-center">
                    {isSelected ? (
                      <motion.div
                        layoutId="ratescape-tour-mouse"
                        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                      >
                        <MouseMascot
                          mood={tile.mood}
                          accent={tile.accent}
                          size={34}
                          badge={tile.id === 'freedom' ? 'freedom' : undefined}
                        />
                      </motion.div>
                    ) : (
                      <span
                        className="h-3 w-3 rounded-sm opacity-45 transition-opacity group-hover:opacity-90"
                        style={{ backgroundColor: tile.color }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>
                <div className="mt-2 font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
                  {tile.title[lang]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Tile Detail Briefing */}
        <div className="surface-inset mt-5 grid gap-5 rounded-2xl p-5 lg:grid-cols-[1.25fr_0.95fr] lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider" style={{ color: activeTile.color }}>
              {activeTile.id === 'freedom' ? <Crown className="h-4 w-4" /> : <Wallet className="h-4 w-4" />}
              {activeTile.title[lang]}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#2C332E] dark:text-[#D9E0DC]">
              {activeTile.boardRule[lang]}
            </p>
            <div className="mt-3 inline-block rounded-xl border border-[#DDD2BC] bg-[#FFFDF8] px-3.5 py-2 font-mono text-xs font-bold text-[#161A17] dark:border-[#2B3631] dark:bg-[#161D1A] dark:text-[#F2EFE7]">
              {activeTile.formula[lang]}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[#DDD2BC] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5 dark:border-[#2B3631]">
            <p className="text-sm leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
              {activeTile.realLife[lang]}
            </p>
            <div>
              <button
                type="button"
                onClick={() => onNavigate(activeTile.target)}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: activeTile.color }}
              >
                {activeTile.cta[lang]}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 3. REAL RATESCAPE GALLERY — DESKTOP (6) & MOBILE (6) SCREENSHOTS */}
      <section className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8700E] dark:text-[#FF9A3D]">
              {sl ? 'Pravi posnetki igre RATESCAPE' : 'Real RATESCAPE Screenshots'}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#161A17] sm:text-3xl dark:text-[#F2EFE7]">
              {sl ? 'Poglej, kako igra izgleda na računalniku in telefonu' : 'Explore the game across desktop and mobile'}
            </h2>
          </div>

          {/* Device Switcher */}
          <div className="inline-flex self-start rounded-xl border border-[#DDD2BC] bg-[#FFFDF8] p-1 dark:border-[#2B3631] dark:bg-[#161D1A]">
            <button
              type="button"
              onClick={() => setGalleryDevice('desktop')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all ${
                galleryDevice === 'desktop'
                  ? 'bg-[#161A17] text-white shadow-xs dark:bg-[#F2EFE7] dark:text-[#0E1311]'
                  : 'text-[#4B534E] hover:text-[#161A17] dark:text-[#B4BEB8]'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              {sl ? 'Računalnik (6)' : 'Desktop (6)'}
            </button>
            <button
              type="button"
              onClick={() => setGalleryDevice('mobile')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all ${
                galleryDevice === 'mobile'
                  ? 'bg-[#161A17] text-white shadow-xs dark:bg-[#F2EFE7] dark:text-[#0E1311]'
                  : 'text-[#4B534E] hover:text-[#161A17] dark:text-[#B4BEB8]'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              {sl ? 'Telefon (6)' : 'Phone (6)'}
            </button>
          </div>
        </div>

        <div
          className={
            galleryDevice === 'desktop'
              ? 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6'
          }
        >
          {visibleShots.map((shot) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => setLightboxShot(shot)}
              className="surface-card group flex flex-col overflow-hidden rounded-2xl text-left transition-all duration-200 hover:-translate-y-1"
            >
              <div className="relative overflow-hidden bg-[#141A17]">
                <img
                  src={shot.src[lang]}
                  alt={shot.caption[lang]}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                    shot.device === 'desktop' ? 'aspect-[16/10]' : 'aspect-[9/18]'
                  }`}
                />
                <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-black/65 text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
              <div className="p-3.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#14875B] dark:text-[#3DCB8F]">
                  {shot.tag[lang]}
                </div>
                <p className="mt-1 text-xs leading-snug font-medium text-[#2C332E] dark:text-[#D9E0DC]">
                  {shot.caption[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. SYNCED PERSONAL PROGRESS + CLOUD ACCOUNT STRIP */}
      <section className="surface-card rounded-2xl p-6">
        <div className="grid gap-6 lg:grid-cols-[240px_1fr] lg:items-center">
          <div className="flex justify-center">
            <DualRingGauge
              escapePct={metrics.escapePct}
              freedomScore={metrics.freedomScore}
              lang={lang}
              size={196}
            />
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <MouseMascot
                  mood={gameProgress.games.escaped > 0 ? 'freedom' : 'happy'}
                  accent={gameProgress.games.escaped > 0 ? 'gold' : 'green'}
                  size={44}
                  badge={state.activeBadge}
                />
                <div>
                  <h2 className="font-display text-xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
                    {UI_TEXT.home.syncHeading[lang]}
                  </h2>
                  <p className="mt-0.5 text-sm text-[#5B625D] dark:text-[#A2ACA6]">
                    {signedIn
                      ? sl
                        ? `Povezano z enotnim RAXDEV računom (${rxAccount.displayName || rxAccount.email}) — napredek, aktivnost in igre se sinhronizirajo med vsemi RAXDEV aplikacijami.`
                        : `Connected with your unified RAXDEV account (${rxAccount.displayName || rxAccount.email}) — progress, activity, and saves sync across all RAXDEV apps.`
                      : sl
                        ? 'Prijavi se z enotnim RAXDEV Google računom za sinhronizacijo napredka, aktivnosti in shranjenih iger med vsemi RAXDEV aplikacijami.'
                        : 'Sign in with your unified RAXDEV Google account to sync progress, activity, and saved games across all RAXDEV apps.'}
                  </p>
                </div>
              </div>

              {!signedIn && (
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={onGoogleSignIn}
                  title={sl ? 'Poveži z RAXDEV Google računom' : 'Connect RAXDEV Google Account'}
                  aria-label={sl ? 'Poveži z RAXDEV Google računom' : 'Connect RAXDEV Google Account'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD2BC] bg-[#FFFDF8] shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md disabled:opacity-60 dark:border-[#2B3631] dark:bg-[#1E2723]"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.29v3.1A12 12 0 0 0 12 24z" />
                    <path fill="#FBBC05" d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.29a12 12 0 0 0 0 10.78l3.99-3.1z" />
                    <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l3.99 3.1c.95-2.84 3.6-4.96 6.72-4.96z" />
                  </svg>
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-[#DDD2BC] pt-4 sm:grid-cols-4 dark:border-[#2B3631]">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
                  {UI_TEXT.home.cardsUnlocked[lang]}
                </div>
                <div className="mt-0.5 font-display text-2xl font-bold tabular-nums text-[#14875B] dark:text-[#3DCB8F]">
                  {unlockedCardsCount} / 27
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
                  {UI_TEXT.home.gamesPlayed[lang]}
                </div>
                <div className="mt-0.5 font-display text-2xl font-bold tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
                  {gameProgress.games.played}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
                  {UI_TEXT.home.gamesEscaped[lang]}
                </div>
                <div className="mt-0.5 font-display text-2xl font-bold tabular-nums text-[#E8700E] dark:text-[#FF9A3D]">
                  {gameProgress.games.escaped}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
                  {UI_TEXT.home.gamesWon[lang]}
                </div>
                <div className="mt-0.5 font-display text-2xl font-bold tabular-nums text-[#C8900A] dark:text-[#F1BA3C]">
                  {gameProgress.games.won}
                </div>
              </div>
            </div>

            {activeSave && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#E8700E]/10 px-4 py-2.5 text-sm">
                <span className="font-medium text-[#8F4003] dark:text-[#FFD0A3]">
                  {sl
                    ? `Aktivna shranjena igra RATESCAPE (krog ${activeSave.round ?? 1}${activeSave.limit ? ` / ${activeSave.limit}` : ''})`
                    : `Saved RATESCAPE session ready (round ${activeSave.round ?? 1}${activeSave.limit ? ` / ${activeSave.limit}` : ''})`}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('game')}
                  className="inline-flex items-center gap-1 font-bold text-[#E8700E] hover:underline dark:text-[#FF9A3D]"
                >
                  {UI_TEXT.home.resumeSaved[lang]}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE SPLIT: 60-SECOND IQ QUIZ + 3-NUMBER BASELINE CALCULATOR */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div id="iq-quiz-card" className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-7">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
                {UI_TEXT.home.ctaQuiz[lang]}
              </h2>
              <span className="text-xs font-bold text-[#C8900A] dark:text-[#F1BA3C]">
                {sl ? '4 vprašanja · +60 XP' : '4 questions · +60 XP'}
              </span>
            </div>

            {quizStep !== 'idle' && (
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EDE5D4] dark:bg-[#1E2723]">
                <div
                  className="h-full rounded-full bg-[#14875B] transition-all duration-300 dark:bg-[#3DCB8F]"
                  style={{ width: `${quizProgressPct}%` }}
                />
              </div>
            )}

            {quizStep === 'idle' && (
              <div className="mt-4 space-y-5">
                <p className="text-sm leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
                  {sl
                    ? 'Preveri svoje finančne instinkte na 4 ključnih pravilih iz igre RATESCAPE: razlika med sredstvom in razvado, prag 2 Plačilnih dni, Gospodarska ura in past 36 % obresti.'
                    : 'Test your instincts on 4 core RATESCAPE principles: assets vs. pleasedads, the 2-Payday escape rule, Economy Clock timing, and the 36% APR trap.'}
                </p>

                {state.iqQuizScore !== null && (
                  <div className="surface-inset flex items-center justify-between rounded-xl px-4 py-3 text-sm">
                    <span className="font-medium text-[#4B534E] dark:text-[#B4BEB8]">
                      {sl ? 'Tvoj najboljši rezultat' : 'Your best score'}
                    </span>
                    <span className="font-display text-base font-bold tabular-nums text-[#14875B] dark:text-[#3DCB8F]">
                      {state.iqQuizScore} / {QUICK_IQ_QUIZ.length}
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleRestartQuiz}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#14875B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#14875B]/20 transition-all hover:-translate-y-0.5 hover:bg-[#0F6E49] dark:bg-[#2AA876] dark:text-[#0B1913]"
                >
                  <Compass className="h-4 w-4" />
                  {sl ? 'Začni 60-sekundni test' : 'Start 60-Second Check'}
                </button>
              </div>
            )}

            {quizStep === 'playing' && (
              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
                  <span>
                    {sl
                      ? `Vprašanje ${qIndex + 1} / ${QUICK_IQ_QUIZ.length}`
                      : `Question ${qIndex + 1} / ${QUICK_IQ_QUIZ.length}`}
                  </span>
                  <span className="tabular-nums text-[#14875B] dark:text-[#3DCB8F]">
                    {sl ? `Točke: ${score}` : `Score: ${score}`}
                  </span>
                </div>

                <p className="font-display text-lg font-semibold leading-snug text-[#161A17] dark:text-[#F2EFE7]">
                  {currentQ.q[lang]}
                </p>

                <div className="space-y-2.5">
                  {currentQ.options[lang].map((opt, idx) => {
                    const isPicked = selectedOpt === idx;
                    const isCorrect = idx === currentQ.correct;
                    let cls =
                      'border-[#DDD2BC] bg-[#F4EFE4]/60 text-[#161A17] hover:border-[#14875B]/60 hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:bg-[#0E1311] dark:text-[#F2EFE7] dark:hover:bg-[#1E2723]';
                    if (selectedOpt !== null) {
                      if (isCorrect) {
                        cls =
                          'border-[#14875B] bg-[#14875B]/12 text-[#0D5C3E] dark:border-[#3DCB8F] dark:bg-[#3DCB8F]/15 dark:text-[#9BE8C5]';
                      } else if (isPicked) {
                        cls =
                          'border-[#D93D26] bg-[#D93D26]/12 text-[#8F2112] dark:border-[#F0644E] dark:bg-[#F0644E]/15 dark:text-[#F9B4A9]';
                      } else {
                        cls =
                          'border-[#DDD2BC]/60 bg-[#F4EFE4]/30 text-[#7D857F] opacity-65 dark:border-[#2B3631]/60 dark:bg-[#0E1311]/40';
                      }
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={selectedOpt !== null}
                        onClick={() => handleSelectOption(idx)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition-all ${cls}`}
                      >
                        <span className="mt-0.5 shrink-0">
                          {selectedOpt !== null && isCorrect ? (
                            <CheckCircle2 className="h-4 w-4 text-[#14875B] dark:text-[#3DCB8F]" />
                          ) : selectedOpt !== null && isPicked ? (
                            <XCircle className="h-4 w-4 text-[#D93D26] dark:text-[#F0644E]" />
                          ) : (
                            <span className="flex h-5 w-5 items-center justify-center rounded-md border border-current/25 font-display text-xs font-bold opacity-65">
                              {String.fromCharCode(65 + idx)}
                            </span>
                          )}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {selectedOpt !== null && (
                  <div className="surface-inset rounded-xl p-4 text-sm text-[#2C332E] dark:text-[#D9E0DC]">
                    <p className="leading-relaxed">{currentQ.explain[lang]}</p>
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#161A17] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2C332E] dark:bg-[#F2EFE7] dark:text-[#0E1311]"
                    >
                      {qIndex + 1 < QUICK_IQ_QUIZ.length
                        ? sl
                          ? 'Naslednje vprašanje'
                          : 'Next question'
                        : sl
                          ? 'Pokaži rezultat'
                          : 'See result'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {quizStep === 'done' && (
              <div className="mt-4 space-y-4">
                <div className="rounded-xl border border-[#14875B]/40 bg-[#14875B]/10 p-5 dark:border-[#3DCB8F]/40 dark:bg-[#3DCB8F]/10">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14875B] dark:text-[#3DCB8F]">
                    <Sparkles className="h-4 w-4" />
                    {sl ? 'Rezultat testa' : 'Quiz Result'}
                  </div>
                  <div className="mt-1 font-display text-3xl font-bold tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
                    {score} / {QUICK_IQ_QUIZ.length}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#2C332E] dark:text-[#D9E0DC]">
                    {score === QUICK_IQ_QUIZ.length
                      ? sl
                        ? 'Vrhunsko! Razmišljaš kot strateg Kroga svobode. Odpri napredne module ali zaigraj RATESCAPE.'
                        : 'Spot on! You think like a Freedom Ring strategist. Jump into advanced modules or play RATESCAPE.'
                      : sl
                        ? 'Odličen začetek! Odpri Finančno šolo in utrdi pojme, ki ti bodo prinesli prednost v igri in v življenju.'
                        : 'Strong start! Open Money School to sharpen the mechanics that win both the board and real life.'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('school')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#14875B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0F6E49]"
                  >
                    <BookOpen className="h-4 w-4" />
                    {sl ? 'Odpri Finančno šolo' : 'Open Money School'}
                  </button>
                  <button
                    type="button"
                    onClick={handleRestartQuiz}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD2BC] px-4 py-2.5 text-sm font-semibold text-[#161A17] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:text-[#F2EFE7] dark:hover:bg-[#1E2723]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    {sl ? 'Ponovi' : 'Retry'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3-Number Personal Escape Baseline Calculator */}
        <form
          onSubmit={handleBaselineSubmit}
          className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
        >
          <div>
            <h2 className="font-display text-xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
              {UI_TEXT.home.baselineTitle[lang]}
            </h2>
            <p className="mt-1 text-sm text-[#5B625D] dark:text-[#A2ACA6]">
              {UI_TEXT.home.baselineSubtitle[lang]}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                { label: UI_TEXT.home.monthlyIncome[lang], value: baseIncome, onChange: setBaseIncome, min: 0 },
                { label: UI_TEXT.home.monthlyCosts[lang], value: baseCosts, onChange: setBaseCosts, min: 1 },
                { label: UI_TEXT.home.monthlyPassive[lang], value: basePassive, onChange: setBasePassive, min: 0 },
              ].map((field) => (
                <label key={field.label} className="block">
                  <span className="text-xs font-bold text-[#4B534E] dark:text-[#B4BEB8]">
                    {field.label}
                  </span>
                  <div className="relative mt-1.5">
                    <input
                      type="number"
                      min={field.min}
                      step={10}
                      value={field.value}
                      onChange={(e) => field.onChange(e.target.value)}
                      className="w-full rounded-xl border border-[#DDD2BC] bg-[#F4EFE4] py-2.5 pr-7 pl-3 text-sm font-bold tabular-nums text-[#161A17] transition-colors focus:border-[#14875B] dark:border-[#2B3631] dark:bg-[#0E1311] dark:text-[#F2EFE7]"
                    />
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs font-bold text-[#7D857F]">
                      €
                    </span>
                  </div>
                </label>
              ))}
            </div>

            <div className="surface-inset mt-5 space-y-3 rounded-xl p-4">
              <div>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#4B534E] dark:text-[#B4BEB8]">
                    {sl ? '1. Prag bega (100 % stroškov)' : '1. Rat Race Escape (100% expenses)'}
                  </span>
                  <span className="tabular-nums text-[#E8700E] dark:text-[#FF9A3D]">{previewEscape}%</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#DDD2BC] dark:bg-[#2B3631]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#E8700E] to-[#14875B] transition-all duration-300"
                    style={{ width: `${previewEscape}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#4B534E] dark:text-[#B4BEB8]">
                    {sl ? '2. Ocena svobode 100 (3× stroški)' : '2. Freedom Score 100 (3× expenses)'}
                  </span>
                  <span className="tabular-nums text-[#C8900A] dark:text-[#F1BA3C]">{previewFreedom} / 100</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#DDD2BC] dark:bg-[#2B3631]">
                  <div
                    className="h-full rounded-full bg-[#C8900A] transition-all duration-300 dark:bg-[#F1BA3C]"
                    style={{ width: `${previewFreedom}%` }}
                  />
                </div>
              </div>

              <p className="border-t border-[#DDD2BC] pt-2.5 text-xs font-medium text-[#5B625D] dark:border-[#2B3631] dark:text-[#A2ACA6]">
                {parsedPassive >= parsedCosts
                  ? sl
                    ? 'Čestitke! Pasivni dohodek že pokriva tvoje stroške — v igri bi vstopil v Krog svobode.'
                    : 'Congrats! Passive income covers your expenses — you qualify for the Freedom Ring.'
                  : sl
                    ? `Do 100 % bega ti manjka še ${formatEUR(parsedCosts - parsedPassive, lang)} pasivnega dohodka na mesec.`
                    : `You need ${formatEUR(parsedCosts - parsedPassive, lang)}/mo more passive income to hit 100% escape.`}
              </p>
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#161A17] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2C332E] dark:bg-[#F2EFE7] dark:text-[#0E1311] dark:hover:bg-[#E2D9C5]"
            >
              {UI_TEXT.home.saveBaseline[lang]}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </section>

      {/* 6. THREE CORE PILLARS */}
      <section>
        <h2 className="font-display text-2xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
          {UI_TEXT.home.pillarsTitle[lang]}
        </h2>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {[
            {
              num: '01',
              icon: TrendingUp,
              accentBg: 'bg-[#14875B]/12 text-[#14875B] dark:bg-[#3DCB8F]/15 dark:text-[#3DCB8F]',
              title: sl ? 'Osebna plošča bega' : 'Personal Escape Tracker',
              desc: sl
                ? 'Preslikaj izkaz iz igre v resnično življenje: loči sredstva od razvad, spremljaj tok denarja in sinhroniziraj z Google računom.'
                : 'Bring the board financial sheet into daily life: separate assets from pleasedads, visualize cash flow, and sync via Google.',
              cta: sl ? 'Odpri ploščo' : 'Open Dashboard',
              target: 'dashboard' as const,
            },
            {
              num: '02',
              icon: BookOpen,
              accentBg: 'bg-[#2B63C9]/12 text-[#2B63C9] dark:bg-[#5C96FF]/15 dark:text-[#5C96FF]',
              title: sl ? 'Finančna šola + 27 kartic' : 'Money School + 27 Cards',
              desc: sl
                ? '5 praktičnih modulov, interaktivni Laboratorij priložnosti (Cash-on-Cash ROI) in celoten sinhroniziran Album 27 kartic znanja.'
                : '5 actionable modules, an interactive Deal ROI Lab, and the complete 27-card Knowledge Album synced two-way with RATESCAPE.',
              cta: sl ? 'Začni z učenjem' : 'Start Learning',
              target: 'school' as const,
            },
            {
              num: '03',
              icon: Gamepad2,
              accentBg: 'bg-[#E8700E]/12 text-[#E8700E] dark:bg-[#FF9A3D]/15 dark:text-[#FF9A3D]',
              title: sl ? 'Igraj RATESCAPE v živo' : 'Play RATESCAPE Live',
              desc: sl
                ? 'Preizkusi strategije iz akademije na pravi plošči čez cel zaslon brez tveganja pravega denarja — sam ali v 45-minutni šolski uri.'
                : 'Practice every concept risk-free on the real full-screen board — solo, with friends, or in a 45-minute classroom session.',
              cta: sl ? 'Zaženi igro' : 'Play Now',
              target: 'game' as const,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.target}
                className="surface-card group flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.accentBg}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-sm font-bold text-[#9CA39E] dark:text-[#59645E]">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
                    {item.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(item.target)}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#161A17] transition-colors group-hover:text-[#14875B] dark:text-[#F2EFE7] dark:group-hover:text-[#3DCB8F]"
                >
                  {item.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal for Gallery Inspection with Previous/Next & Keyboard Shortcuts */}
      {lightboxShot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-xs"
          onClick={() => setLightboxShot(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-h-[92vh] max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#161D1A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxShot(null)}
              aria-label="Close"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-black/65 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => stepLightbox(-1)}
              aria-label={sl ? 'Prejšnja slika' : 'Previous screenshot'}
              className="absolute top-1/2 left-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-black/65 text-white hover:bg-black"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => stepLightbox(1)}
              aria-label={sl ? 'Naslednja slika' : 'Next screenshot'}
              className="absolute top-1/2 right-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-black/65 text-white hover:bg-black"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <img
              src={lightboxShot.src[lang]}
              alt={lightboxShot.caption[lang]}
              referrerPolicy="no-referrer"
              className={`max-h-[78vh] w-auto object-contain ${
                lightboxShot.device === 'mobile' ? 'mx-auto' : 'w-full'
              }`}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3.5 text-sm text-white">
              <span className="font-semibold">{lightboxShot.caption[lang]}</span>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
                <span className="text-[#3DCB8F]">{lightboxShot.tag[lang]}</span>
                <span className="tabular-nums text-white/60">
                  {lightboxIdx + 1} / {lightboxList.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
