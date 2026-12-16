import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Gamepad2,
  Layers,
  LayoutDashboard,
  Monitor,
  Music,
  Package,
  Play,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  ACADEMY_PROMO_MEDIA,
  RATESCAPE_GALLERY,
  RATESCAPE_MEDIA,
  RAXDEV_ACADEMY_CATALOG_ENTRY,
  RAXDEV_ACADEMY_PRODUCT_HTML,
  type GalleryShot,
} from '../data/gameGallery';
import type { Lang, RatescapeGameProgress } from '../data/knowledgeAlbum';
import { MouseMascot, RatescapeBrandLogo } from './BrandVisuals';

interface ShowcaseViewProps {
  lang: Lang;
  gameProgress: RatescapeGameProgress;
  onNavigate: (tab: 'home' | 'dashboard' | 'school' | 'store' | 'game' | 'showcase') => void;
  onCopySuccess?: (msg: string) => void;
}

export const ShowcaseView: React.FC<ShowcaseViewProps> = ({
  lang,
  gameProgress,
  onNavigate,
  onCopySuccess,
}) => {
  const sl = lang === 'sl';
  const [galleryTab, setGalleryTab] = useState<'bundle' | 'desktop' | 'mobile'>('bundle');
  const [lightboxShot, setLightboxShot] = useState<GalleryShot | null>(null);
  const [showCatalogJson, setShowCatalogJson] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  const visibleShots = RATESCAPE_GALLERY.filter((s) => s.device === galleryTab);
  const unlockedCards = Object.keys(gameProgress.cards).length;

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

  const handleCopyCatalogJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(RAXDEV_ACADEMY_CATALOG_ENTRY, null, 2));
      setCopiedJson(true);
      onCopySuccess?.(
        sl
          ? 'RAXDEV catalog.json zapis kopiran v odložišče!'
          : 'RAXDEV catalog.json entry copied to clipboard!'
      );
      window.setTimeout(() => setCopiedJson(false), 2400);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDownloadProductHtml = () => {
    const blob = new Blob([RAXDEV_ACADEMY_PRODUCT_HTML], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    onCopySuccess?.(
      sl
        ? 'Preneseno: index.html za mapo izdelki/ratescape-academy/ v repozitoriju RAXDEV.'
        : 'Downloaded index.html for izdelki/ratescape-academy/ in your RAXDEV repo.'
    );
  };

  const features = [
    {
      icon: LayoutDashboard,
      accent: 'text-[#14875B] bg-[#14875B]/12 dark:text-[#3DCB8F] dark:bg-[#3DCB8F]/15',
      title: sl ? 'Osebna plošča bega & Tok denarja' : 'Personal Escape Tracker & Cash Flow',
      desc: sl
        ? 'Dvojni merilnik bega (100 % pasivnega toka) in Ocene svobode (3× stroški), 6-mesečni grafikon ter jasno ločevanje sredstev od razvad.'
        : 'Dual Rat Race Escape (100%) and Freedom Score (3× expenses) rings, 6-month cash-flow chart, and asset-vs-liability tracking.',
    },
    {
      icon: TrendingUp,
      accent: 'text-[#2B63C9] bg-[#2B63C9]/12 dark:text-[#5C96FF] dark:bg-[#5C96FF]/15',
      title: sl ? '5 učnih modulov & Laboratorij ROI' : '5 Learning Modules & Deal ROI Lab',
      desc: sl
        ? 'Praktični scenariji in interaktivni kalkulator Cash-on-Cash donosa za nepremičnine, podjetja, dividende in lastne projekte.'
        : 'Real-world scenarios and a live Cash-on-Cash return lab for property, business, dividends, and creator projects.',
    },
    {
      icon: Award,
      accent: 'text-[#C8900A] bg-[#C8900A]/12 dark:text-[#F1BA3C] dark:bg-[#F1BA3C]/15',
      title: sl ? 'Sinhroniziran Album 27 kartic znanja' : '27-Card Synced Knowledge Album',
      desc: sl
        ? 'Vsaka kartica, odklenjena v Akademiji ali med igranjem RATESCAPE, se dvosmerno sinhronizira z napredkom igre.'
        : 'Cards unlocked in Academy lessons or during a RATESCAPE match stay synced two-way across both experiences.',
    },
    {
      icon: Compass,
      accent: 'text-[#E8700E] bg-[#E8700E]/12 dark:text-[#FF9A3D] dark:bg-[#FF9A3D]/15',
      title: sl ? 'Celozaslonska igra & Gospodarska ura' : 'Full-Screen Game & Economy Clock',
      desc: sl
        ? 'Zaženi RATESCAPE v2 neposredno čez cel zaslon in razišči vseh 5 faz gospodarskega cikla z zmagovalnimi potezami.'
        : 'Play live RATESCAPE v2 in true full-screen right inside the Academy and master all 5 Economy Clock phases.',
    },
    {
      icon: Music,
      accent: 'text-[#D6457F] bg-[#D6457F]/12',
      title: sl ? 'Mirna meditativna glasba & Fokus' : 'Calm Meditative Audio & Study Timer',
      desc: sl
        ? 'Tri sproščujoče zvočne kulise (Miren fokus, Jutranji zen, Večerni tok) ter vgrajeni 25-minutni časovnik za zbrano učenje.'
        : 'Three ambient soundscapes (Calm Focus, Morning Zen, Deep Flow) with a built-in 25-minute focus timer.',
    },
    {
      icon: Cloud,
      accent: 'text-[#14875B] bg-[#14875B]/12 dark:text-[#3DCB8F] dark:bg-[#3DCB8F]/15',
      title: sl ? 'Enotna RAXDEV Google prijava & Šole' : 'Unified RAXDEV Cloud & Teacher Plan',
      desc: sl
        ? 'En račun za skakanje med vsemi RAXDEV aplikacijami in igrami ter pripravljen scenarij za 45-minutno šolsko uro.'
        : 'One Google account across all RAXDEV apps and games, plus a structured 45-minute classroom teacher guide.',
    },
  ];

  const facts = [
    { k: sl ? 'Vrsta' : 'Type', v: sl ? 'Paket: Igra + Finančna akademija' : 'Bundle: Board Game + Academy' },
    { k: sl ? 'Starost' : 'Age', v: sl ? '10+ · Družine, šole, mladi' : '10+ · Families & Schools' },
    { k: sl ? 'Vsebina' : 'Included', v: sl ? '5 modulov · ROI Lab · 27 kartic · Igra' : '5 Modules · ROI Lab · 27 Cards · Game' },
    { k: sl ? 'Račun' : 'Account', v: sl ? 'RAXDEV Google oblak' : 'RAXDEV Google Cloud' },
    { k: sl ? 'Različica' : 'Version', v: 'v2.0' },
  ];

  return (
    <div className="space-y-10">
      {/* 1. RAXDEV PRODUCT HERO WITH COLLECTOR BUNDLE BOX + APP EMBLEM */}
      <section className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-gradient-to-br from-[#14875B]/20 via-[#F1BA3C]/12 to-transparent blur-3xl"
        />

        <div className="relative grid gap-9 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-xs font-semibold text-[#5B625D] dark:text-[#A2ACA6]" aria-label="Breadcrumb">
              <a
                href="https://raxdev-apps.github.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#14875B] dark:hover:text-[#3DCB8F]"
              >
                RAXDEV
              </a>
              <span aria-hidden="true">/</span>
              <span>{sl ? 'Izdelki' : 'Products'}</span>
              <span aria-hidden="true">/</span>
              <span className="font-bold text-[#161A17] dark:text-[#F2EFE7]">Ratescape Academy</span>
            </nav>

            {/* Unboxed Metadata (Zero Pills) */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#14875B] dark:text-[#3DCB8F]">
              <span>{sl ? 'Paket finančne pismenosti' : 'Financial Literacy Bundle'}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#E8700E] dark:text-[#FF9A3D]">{sl ? 'V živo' : 'Live'}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#5B625D] dark:text-[#A2ACA6]">v2.0</span>
            </div>

            <div className="mt-3">
              <RatescapeBrandLogo size="lg" mood="happy" accent="green" showAcademy />
            </div>

            <h1 className="text-balance mt-4 font-display text-3xl font-bold tracking-tight text-[#161A17] sm:text-4xl dark:text-[#F2EFE7]">
              {sl
                ? 'Škatla znanja in spletna akademija za obvladovanje denarja.'
                : 'Collector bundle & digital academy for mastering real-life money.'}
            </h1>

            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
              {sl
                ? 'Družabna igra RATESCAPE nauči osnov v 30 minutah na igralni plošči — Ratescape Academy pa to znanje pretvori v tvoj osebni finančni načrt, izračun ROI in datum finančne svobode.'
                : 'The RATESCAPE board game builds intuition around the table — Ratescape Academy turns those instincts into your personal cash-flow dashboard, ROI lab, and Freedom Date roadmap.'}
            </p>

            {/* Primary CTAs matching RAXDEV product pages */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#14875B] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#14875B]/25 transition-all hover:-translate-y-0.5 hover:bg-[#0F6E49] dark:bg-[#2AA876] dark:text-[#0B1913] dark:hover:bg-[#3DCB8F]"
              >
                <LayoutDashboard className="h-4 w-4" />
                {sl ? 'Odpri Akademijo' : 'Open Academy'}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('game')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E8700E] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-[#E8700E]/25 transition-all hover:-translate-y-0.5 hover:bg-[#CC5F07]"
              >
                <Play className="h-4 w-4" />
                {sl ? 'Zaženi igro v paketu' : 'Play Bundled Game'}
              </button>

              <a
                href={RATESCAPE_MEDIA.productPage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD2BC] px-4 py-3.5 text-sm font-bold text-[#161A17] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:text-[#F2EFE7] dark:hover:bg-[#1E2723]"
              >
                <span>{sl ? 'Stran igre RATESCAPE' : 'RATESCAPE Game Page'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Collector Bundle Box Keyart + App Emblem Badge */}
          <div className="relative pb-5 sm:pr-5">
            <div className="overflow-hidden rounded-2xl border border-[#DDD2BC] bg-[#141A17] shadow-2xl shadow-black/20 dark:border-[#2B3631] dark:shadow-black/55">
              <img
                src={ACADEMY_PROMO_MEDIA.bundleBox}
                alt={
                  sl
                    ? 'Zbirateljska škatla in paket RATESCAPE Academy'
                    : 'RATESCAPE Academy Collector Edition Bundle Box'
                }
                referrerPolicy="no-referrer"
                className="aspect-video w-full object-cover"
              />
            </div>

            {/* Overlapping 3D Collector App Icon Emblem */}
            <div className="absolute right-0 bottom-0 hidden items-center gap-3 rounded-2xl border border-[#DDD2BC] bg-[#FFFDF8]/95 p-2.5 shadow-xl backdrop-blur-md sm:flex dark:border-[#2B3631] dark:bg-[#161D1A]/95">
              <img
                src={ACADEMY_PROMO_MEDIA.appIcon}
                alt="Ratescape Academy App Icon"
                referrerPolicy="no-referrer"
                className="h-16 w-16 rounded-xl object-cover shadow-sm"
              />
              <div className="pr-2 text-xs">
                <div className="font-display font-bold text-[#161A17] dark:text-[#F2EFE7]">
                  {sl ? 'Paket 2-v-1' : '2-in-1 Bundle'}
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-[#14875B] dark:text-[#3DCB8F]">
                  {sl ? 'Igra + Akademija' : 'Board + Academy'}
                </div>
                <div className="mt-0.5 text-[11px] text-[#5B625D] dark:text-[#A2ACA6]">
                  {unlockedCards}/27 {sl ? 'kartic' : 'cards'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RAXDEV FACTS STRIP (p-facts) */}
      <section aria-label={sl ? 'Na kratko' : 'Quick facts'} className="surface-card rounded-2xl p-5 sm:p-6">
        <dl className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {facts.map((f) => (
            <div key={f.k}>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
                {f.k}
              </dt>
              <dd className="mt-1 font-display text-sm font-bold text-[#161A17] dark:text-[#F2EFE7]">
                {f.v}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 3. ABOUT + 6 BENTO FEATURES (p-about + p-feats) */}
      <section className="grid gap-8 lg:grid-cols-[0.9fr_1.3fr] lg:items-start">
        <div className="surface-card space-y-4 rounded-2xl p-6 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#14875B] dark:text-[#3DCB8F]">
            {sl ? 'O paketu' : 'About the bundle'}
          </p>
          <h2 className="font-display text-2xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
            {sl ? 'Zakaj je paket RATESCAPE + Academy hit za učenje financ?' : 'Why RATESCAPE + Academy makes financial literacy click'}
          </h2>
          <p className="text-sm leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
            {sl
              ? 'Večina aplikacij za proračun je dolgočasna, večina družabnih iger pa se konča, ko zapreš škatlo. Paket RATESCAPE + Academy združi oboje: v igri preizkušaš naložbe in gospodarske zlome brez tveganja, v akademiji pa vsako pravilo prevedeš v svoje resnične številke.'
              : 'Most budgeting tools feel dry, and most board games end when you pack the box. The RATESCAPE + Academy bundle fuses both: practice investments and market crashes risk-free on the board, then apply every rule directly to your real monthly numbers.'}
          </p>
          <p className="text-sm leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
            {sl
              ? 'Vsaka opravljena lekcija v Akademiji odklene karte v Albumu znanja prave igre, skupni RAXDEV Google račun pa ohrani vse statistike, CashCoine in shranjene igre povezano na vseh napravah.'
              : 'Every completed Academy lesson unlocks Knowledge Cards inside the live game album, while the unified RAXDEV Google account keeps stats, CashCoins, and saved matches connected across every device.'}
          </p>

          <div className="surface-inset flex items-center gap-3 rounded-xl p-4">
            <MouseMascot mood="freedom" accent="gold" size={40} badge="freedom" />
            <div className="text-xs leading-relaxed text-[#2C332E] dark:text-[#D9E0DC]">
              <strong className="block font-display text-sm text-[#161A17] dark:text-[#F2EFE7]">
                {sl ? 'Usklajeno za šole in družine (10+)' : 'Built for classrooms & families (10+)'}
              </strong>
              {sl
                ? 'Vključuje 45-minutni učni načrt, 60-sekundni IQ test in način celotnega zaslona za projektor.'
                : 'Includes a 45-minute teacher guide, 60-second Financial IQ check, and full-screen board projection.'}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="surface-card rounded-2xl p-5">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${feat.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 font-display text-base font-bold text-[#161A17] dark:text-[#F2EFE7]">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. PREDSTAVITVENE SLIKE & GALERIJA ZASLONOV (Bundle / Desktop / Phone) */}
      <section className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8700E] dark:text-[#FF9A3D]">
              {sl ? 'Galerija paketa in aplikacije' : 'Product & Screen Gallery'}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#161A17] sm:text-3xl dark:text-[#F2EFE7]">
              {sl ? 'Predstavitvene slike paketa in zasloni igre' : 'Bundle keyart, app emblem & live screens'}
            </h2>
          </div>

          <div className="inline-flex flex-wrap self-start rounded-xl border border-[#DDD2BC] bg-[#FFFDF8] p-1 dark:border-[#2B3631] dark:bg-[#161D1A]">
            {[
              { id: 'bundle' as const, icon: Package, label: sl ? 'Paket & Ikona (2)' : 'Bundle & Icon (2)' },
              { id: 'desktop' as const, icon: Monitor, label: sl ? 'Računalnik (6)' : 'Desktop (6)' },
              { id: 'mobile' as const, icon: Smartphone, label: sl ? 'Telefon (6)' : 'Phone (6)' },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = galleryTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGalleryTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all ${
                    active
                      ? 'bg-[#161A17] text-white shadow-xs dark:bg-[#F2EFE7] dark:text-[#0E1311]'
                      : 'text-[#4B534E] hover:text-[#161A17] dark:text-[#B4BEB8]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={
            galleryTab === 'bundle'
              ? 'grid gap-6 md:grid-cols-[1.4fr_0.8fr]'
              : galleryTab === 'desktop'
                ? 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'
                : 'grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6'
          }
        >
          {visibleShots.map((shot) => (
            <div key={shot.id} className="surface-card group flex flex-col overflow-hidden rounded-2xl">
              <button
                type="button"
                onClick={() => setLightboxShot(shot)}
                className="relative overflow-hidden bg-[#141A17] text-left"
              >
                <img
                  src={shot.src[lang]}
                  alt={shot.caption[lang]}
                  referrerPolicy="no-referrer"
                  className={`w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                    shot.id === 'b02'
                      ? 'aspect-square object-cover'
                      : shot.device === 'mobile'
                        ? 'aspect-[9/18] object-cover'
                        : 'aspect-video object-cover'
                  }`}
                />
                <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-lg bg-black/65 text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#14875B] dark:text-[#3DCB8F]">
                    {shot.tag[lang]}
                  </div>
                  <p className="mt-1 text-xs leading-snug font-medium text-[#2C332E] dark:text-[#D9E0DC]">
                    {shot.caption[lang]}
                  </p>
                </div>

                {shot.device === 'bundle' && (
                  <a
                    href={shot.src[lang]}
                    download={`${shot.id === 'b01' ? 'ratescape-academy-keyart' : 'ratescape-academy-icon'}.jpg`}
                    className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[#DDD2BC] px-3 py-1.5 text-xs font-bold text-[#161A17] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:text-[#F2EFE7] dark:hover:bg-[#1E2723]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {sl ? 'Prenesi sliko za RAXDEV' : 'Download asset for RAXDEV'}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. RAXDEV PUBLISH HELPER (Ready-to-paste catalog.json entry) */}
      <section className="surface-card rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2B63C9]/12 text-[#2B63C9] dark:bg-[#5C96FF]/15 dark:text-[#5C96FF]">
              <Code2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
                {sl ? 'Pripravljeno za RAXDEV katalog (catalog.json)' : 'Ready for RAXDEV catalog (catalog.json)'}
              </h3>
              <p className="mt-0.5 text-xs text-[#5B625D] dark:text-[#A2ACA6]">
                {sl
                  ? 'Kopiraj celoten opis izdelka, dejstva in funkcije neposredno v svoj RAXDEV catalog.json za podstran /izdelki/ratescape-academy/.'
                  : 'Copy the complete product entry, facts, and features directly into your RAXDEV catalog.json for /izdelki/ratescape-academy/.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCatalogJson((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD2BC] px-3.5 py-2 text-xs font-bold text-[#161A17] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:text-[#F2EFE7] dark:hover:bg-[#1E2723]"
            >
              <Layers className="h-3.5 w-3.5" />
              {showCatalogJson ? (sl ? 'Skrij JSON' : 'Hide JSON') : sl ? 'Prikaži JSON' : 'Show JSON'}
            </button>

            <button
              type="button"
              onClick={handleDownloadProductHtml}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#14875B]/40 bg-[#14875B]/10 px-3.5 py-2 text-xs font-bold text-[#14875B] hover:bg-[#14875B]/20 dark:border-[#3DCB8F]/40 dark:bg-[#3DCB8F]/10 dark:text-[#3DCB8F]"
            >
              <Download className="h-3.5 w-3.5" />
              {sl ? 'Prenesi izdelki/.../index.html' : 'Download product page HTML'}
            </button>

            <button
              type="button"
              onClick={() => void handleCopyCatalogJson()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#161A17] px-4 py-2 text-xs font-bold text-white hover:bg-[#2C332E] dark:bg-[#F2EFE7] dark:text-[#0E1311]"
            >
              {copiedJson ? <Check className="h-3.5 w-3.5 text-[#3DCB8F]" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedJson ? (sl ? 'Kopirano!' : 'Copied!') : sl ? 'Kopiraj za RAXDEV' : 'Copy for RAXDEV'}
            </button>
          </div>
        </div>

        <div className="surface-inset mt-4 grid gap-2 rounded-xl p-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
          {[
            { path: 'catalog.json', note: sl ? 'Dodaj v projects[]' : 'Add to projects[]' },
            { path: 'izdelki/ratescape-academy/index.html', note: sl ? 'Predstavitvena podstran' : 'Product showcase page' },
            { path: 'assets/products/ratescape-academy/keyart.jpg', note: sl ? 'Slika paketa (b01)' : 'Bundle box keyart (b01)' },
            { path: 'assets/icons/apps/ratescape-academy.jpg', note: sl ? 'Ikona aplikacije (b02)' : 'App icon badge (b02)' },
          ].map((item) => (
            <div key={item.path} className="rounded-lg border border-[#DDD2BC] bg-[#FFFDF8] p-2.5 dark:border-[#2B3631] dark:bg-[#161D1A]">
              <div className="font-mono text-[11px] font-bold text-[#14875B] dark:text-[#3DCB8F] break-all">
                {item.path}
              </div>
              <div className="mt-0.5 text-[11px] text-[#5B625D] dark:text-[#A2ACA6]">
                {item.note}
              </div>
            </div>
          ))}
        </div>

        {showCatalogJson && (
          <pre className="surface-inset mt-4 max-h-80 overflow-auto rounded-xl p-4 font-mono text-xs leading-relaxed text-[#161A17] dark:text-[#D9E0DC]">
            {JSON.stringify(RAXDEV_ACADEMY_CATALOG_ENTRY, null, 2)}
          </pre>
        )}
      </section>

      {/* 6. FINAL CTA BANNER (p-final) */}
      <section className="surface-card flex flex-wrap items-center justify-between gap-6 rounded-3xl p-6 sm:p-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14875B] dark:text-[#3DCB8F]">
            <Sparkles className="h-4 w-4" />
            {sl ? 'Preizkusi paket v živo' : 'Experience the bundle live'}
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
            {sl ? 'Začni v Akademiji ali skoči na igralno ploščo' : 'Start in the Academy or jump straight onto the board'}
          </h2>
          <p className="mt-1 text-sm text-[#5B625D] dark:text-[#A2ACA6]">
            {sl
              ? 'Vse je povezano z enim RAXDEV Google računom in deluje na računalniku, tablici in telefonu.'
              : 'Everything syncs with one RAXDEV Google account across computer, tablet, and phone.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('school')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DDD2BC] bg-[#FFFDF8] px-4 py-3 text-sm font-bold text-[#161A17] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:bg-[#1E2723] dark:text-[#F2EFE7] dark:hover:bg-[#27332E]"
          >
            <BookOpen className="h-4 w-4 text-[#2B63C9] dark:text-[#5C96FF]" />
            {sl ? 'Finančna šola' : 'Money School'}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('game')}
            className="inline-flex items-center gap-2 rounded-xl bg-[#E8700E] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#E8700E]/20 hover:bg-[#CC5F07]"
          >
            <Gamepad2 className="h-4 w-4" />
            {sl ? 'Odpri igro RATESCAPE' : 'Play RATESCAPE'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Lightbox Modal */}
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
              aria-label={sl ? 'Prejšnja slika' : 'Previous image'}
              className="absolute top-1/2 left-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-black/65 text-white hover:bg-black"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => stepLightbox(1)}
              aria-label={sl ? 'Naslednja slika' : 'Next image'}
              className="absolute top-1/2 right-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-black/65 text-white hover:bg-black"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <img
              src={lightboxShot.src[lang]}
              alt={lightboxShot.caption[lang]}
              referrerPolicy="no-referrer"
              className={`max-h-[78vh] w-auto object-contain ${
                lightboxShot.device === 'mobile' || lightboxShot.id === 'b02' ? 'mx-auto' : 'w-full'
              }`}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3.5 text-sm text-white">
              <span className="font-semibold">{lightboxShot.caption[lang]}</span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#3DCB8F]">
                {lightboxShot.tag[lang]}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
