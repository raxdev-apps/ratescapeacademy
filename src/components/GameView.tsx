import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Building2,
  Compass,
  Maximize2,
  Minimize2,
  Play,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { RATESCAPE_MEDIA } from '../data/gameGallery';
import { UI_TEXT } from '../data/i18n';
import type { Lang, RatescapeActiveSave, RatescapeGameProgress } from '../data/knowledgeAlbum';
import { EconomyClockWidget, MouseMascot, RatescapeBrandLogo, type EconomyPhase } from './BrandVisuals';

interface GameViewProps {
  lang: Lang;
  gameProgress: RatescapeGameProgress;
  activeSave: RatescapeActiveSave | null;
  onRefreshSync: () => void;
  onOpenAlbum: () => void;
  onGamePlayingChange?: (playing: boolean) => void;
}

/** Always the live game (same site, so both share the album), never a copy that would get old. */
const LIVE_GAME_URL =
  (window.location.hostname === 'raxdev-apps.github.io' ? '' : 'https://raxdev-apps.github.io') + '/ratescape/';

export const GameView: React.FC<GameViewProps> = ({
  lang,
  gameProgress,
  activeSave,
  onRefreshSync,
  onOpenAlbum,
  onGamePlayingChange,
}) => {
  const sl = lang === 'sl';
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [clockPhase, setClockPhase] = useState<EconomyPhase>('warning');
  const stageRef = useRef<HTMLDivElement | null>(null);

  const unlockedCards = Object.keys(gameProgress.cards).length;

  useEffect(() => {
    onGamePlayingChange?.(isPlaying);
    return () => onGamePlayingChange?.(false);
  }, [isPlaying, onGamePlayingChange]);

  const enterFullscreen = useCallback(async () => {
    setIsFullscreen(true);
    const el = stageRef.current;
    if (el && el.requestFullscreen && !document.fullscreenElement) {
      try {
        await el.requestFullscreen();
      } catch {
        // Fallback viewport-fixed fullscreen overlay remains active cleanly
      }
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    setIsFullscreen(false);
    if (document.fullscreenElement && document.exitFullscreen) {
      try {
        await document.exitFullscreen();
      } catch {
        // Ignore
      }
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (isFullscreen) {
      void exitFullscreen();
    } else {
      void enterFullscreen();
    }
  }, [isFullscreen, enterFullscreen, exitFullscreen]);

  // Sync native browser fullscreen exit & ESC key
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        void exitFullscreen();
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen, exitFullscreen]);

  // Lock background scroll while viewport fullscreen overlay is open
  useEffect(() => {
    if (!isFullscreen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isFullscreen]);

  const launchGame = (startFullscreen = false) => {
    setIsPlaying(true);
    if (startFullscreen) {
      setIsFullscreen(true);
      window.setTimeout(() => {
        const el = stageRef.current;
        if (el && el.requestFullscreen && !document.fullscreenElement) {
          el.requestFullscreen().catch(() => undefined);
        }
      }, 60);
    }
  };

  const handleCloseGame = () => {
    void exitFullscreen();
    setIsPlaying(false);
    onRefreshSync();
  };

  if (isPlaying) {
    return (
      <div
        ref={stageRef}
        className={
          isFullscreen
            ? 'fixed inset-0 z-[60] flex flex-col bg-[#0E1311]'
            : 'space-y-4'
        }
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 ${
            isFullscreen
              ? 'border-b border-white/10 bg-[#131916]/95 text-[#F2EFE7] backdrop-blur-md'
              : 'surface-card rounded-2xl'
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCloseGame}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-colors ${
                isFullscreen
                  ? 'border-white/15 bg-white/5 text-white hover:bg-white/12'
                  : 'border-[#DDD2BC] text-[#161A17] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:text-[#F2EFE7] dark:hover:bg-[#1E2723]'
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              {UI_TEXT.game.closeGameBtn[lang]}
            </button>
            <RatescapeBrandLogo size="sm" showAcademy={false} mood="happy" accent="green" />
            <span
              className={`hidden text-xs font-medium sm:inline ${
                isFullscreen ? 'text-white/65' : 'text-[#5B625D] dark:text-[#A2ACA6]'
              }`}
            >
              · {sl ? 'Igra v živo' : 'Live Board'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRefreshSync}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                isFullscreen
                  ? 'border-white/15 bg-white/5 text-[#3DCB8F] hover:bg-white/12'
                  : 'border-[#DDD2BC] text-[#14875B] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:text-[#3DCB8F] dark:hover:bg-[#1E2723]'
              }`}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {UI_TEXT.game.syncNow[lang]} ({unlockedCards}/27)
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                isFullscreen
                  ? 'bg-[#E8700E] text-white hover:bg-[#CC5F07]'
                  : 'bg-[#161A17] text-white hover:bg-[#2C332E] dark:bg-[#F2EFE7] dark:text-[#0E1311]'
              }`}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" />
                  <span>{sl ? 'Zapri cel zaslon (ESC)' : 'Exit Fullscreen (ESC)'}</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>{sl ? 'Cel zaslon' : 'Full Screen'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div
          className={
            isFullscreen
              ? 'flex-1 overflow-hidden bg-[#F8EEDB]'
              : 'h-[78vh] min-h-[600px] overflow-hidden rounded-2xl border border-[#DDD2BC] bg-[#F8EEDB] shadow-xl dark:border-[#2B3631]'
          }
        >
          <iframe
            src={LIVE_GAME_URL}
            title="RATESCAPE Live Board Game"
            allow="fullscreen; autoplay"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Live Game Launcher Hero with Real Keyart + Instant Fullscreen Launch */}
      <section className="surface-card overflow-hidden rounded-3xl p-6 sm:p-9">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.95fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E8700E] dark:text-[#FF9A3D]">
              {sl
                ? 'Končna različica v2.0 · 4 jeziki · Za 1–4 igralce ali cel razred'
                : 'Live Final Edition v2.0 · 4 Languages · 1–4 Players or Classroom'}
            </p>
            <h1 className="text-balance mt-2 font-display text-3xl font-bold text-[#161A17] sm:text-4xl dark:text-[#F2EFE7]">
              {UI_TEXT.game.title[lang]}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
              {UI_TEXT.game.subtitle[lang]}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => launchGame(false)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E8700E] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#E8700E]/25 transition-all hover:-translate-y-0.5 hover:bg-[#CC5F07]"
              >
                <Play className="h-4 w-4" />
                {activeSave
                  ? sl
                    ? `Nadaljuj igro (krog ${activeSave.round ?? 1})`
                    : `Resume Game (round ${activeSave.round ?? 1})`
                  : UI_TEXT.game.launchBtn[lang]}
              </button>

              <button
                type="button"
                onClick={() => launchGame(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#161A17] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#2C332E] dark:bg-[#F2EFE7] dark:text-[#0E1311] dark:hover:bg-[#E2D9C5]"
              >
                <Maximize2 className="h-4 w-4" />
                {sl ? 'Igraj čez cel zaslon' : 'Play Full Screen'}
              </button>

              <button
                type="button"
                onClick={onOpenAlbum}
                className="inline-flex items-center gap-2 rounded-xl border border-[#DDD2BC] bg-[#FFFDF8] px-4 py-3.5 text-sm font-bold text-[#161A17] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:bg-[#1E2723] dark:text-[#F2EFE7] dark:hover:bg-[#27332E]"
              >
                <Award className="h-4 w-4 text-[#14875B] dark:text-[#3DCB8F]" />
                {sl ? `Album (${unlockedCards}/27)` : `Album (${unlockedCards}/27)`}
              </button>
            </div>

            {/* Compact Synced Board Record */}
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#DDD2BC] pt-5 sm:grid-cols-4 dark:border-[#2B3631]">
              <div>
                <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                  {sl ? 'Odigrane igre' : 'Games'}
                </div>
                <div className="font-display text-2xl font-bold tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
                  {gameProgress.games.played}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                  {sl ? 'Pobegi' : 'Escapes'}
                </div>
                <div className="font-display text-2xl font-bold tabular-nums text-[#E8700E] dark:text-[#FF9A3D]">
                  {gameProgress.games.escaped}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                  {sl ? 'Zmage' : 'Wins'}
                </div>
                <div className="font-display text-2xl font-bold tabular-nums text-[#C8900A] dark:text-[#F1BA3C]">
                  {gameProgress.games.won}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                  {sl ? 'Kartice' : 'Cards'}
                </div>
                <div className="font-display text-2xl font-bold tabular-nums text-[#14875B] dark:text-[#3DCB8F]">
                  {unlockedCards}/27
                </div>
              </div>
            </div>
          </div>

          {/* Click-to-play real Keyart preview */}
          <div className="relative">
            <div className="group relative overflow-hidden rounded-2xl border border-[#DDD2BC] bg-[#141A17] shadow-xl dark:border-[#2B3631]">
              <button
                type="button"
                onClick={() => launchGame(false)}
                className="relative block w-full text-left"
              >
                <img
                  src={RATESCAPE_MEDIA.keyart[lang]}
                  alt="RATESCAPE Board Game"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/35">
                  <span className="inline-flex items-center gap-2 rounded-2xl bg-[#E8700E] px-5 py-3 font-display text-base font-bold text-white shadow-lg transition-transform group-hover:scale-105">
                    <Play className="h-5 w-5 fill-current" />
                    {UI_TEXT.game.launchBtn[lang]}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => launchGame(true)}
                aria-label={sl ? 'Zaženi čez cel zaslon' : 'Launch in full screen'}
                title={sl ? 'Zaženi čez cel zaslon' : 'Launch in full screen'}
                className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-xl bg-black/75 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-xs transition-colors hover:bg-black"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                {sl ? 'Cel zaslon' : 'Full Screen'}
              </button>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs font-medium text-[#5B625D] dark:text-[#A2ACA6]">
              <span className="inline-flex items-center gap-2">
                <MouseMascot
                  mood={gameProgress.games.won > 0 ? 'freedom' : 'happy'}
                  accent={gameProgress.games.won > 0 ? 'gold' : 'green'}
                  size={28}
                />
                {sl ? '7 igralnih tabel · 7 poklicev · 18 sanj' : '7 boards · 7 professions · 18 dreams'}
              </span>
              <button
                type="button"
                onClick={onRefreshSync}
                className="inline-flex items-center gap-1 font-bold text-[#14875B] hover:underline dark:text-[#3DCB8F]"
              >
                <RefreshCw className="h-3 w-3" />
                {UI_TEXT.game.syncNow[lang]}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Economy Clock Strategy Explorer */}
      <section className="surface-card rounded-2xl p-6 sm:p-8">
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2B63C9] dark:text-[#5C96FF]">
            <Compass className="h-4 w-4" />
            {sl ? 'Interaktivni vodič strategije' : 'Interactive Strategy Guide'}
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
            {sl ? 'Obvladaj Gospodarsko uro RATESCAPE' : 'Master the RATESCAPE Economy Clock'}
          </h2>
          <p className="mt-1 text-sm text-[#5B625D] dark:text-[#A2ACA6]">
            {sl
              ? 'Klikni katero koli fazo na uri, da vidiš vpliv na borzo, nepremičnine in najboljšo potezo v igri.'
              : 'Click any phase on the clock to see its effect on stocks, deals, and your optimal board move.'}
          </p>
        </div>

        <EconomyClockWidget phase={clockPhase} onSelectPhase={setClockPhase} lang={lang} />
      </section>

      {/* Two Rings & Core Rules Reference */}
      <section className="grid gap-5 md:grid-cols-3">
        <div className="surface-card rounded-2xl p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14875B]/12 text-[#14875B] dark:bg-[#3DCB8F]/15 dark:text-[#3DCB8F]">
            <TrendingUp className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
            {sl ? '1. Podganja dirka (24 polj)' : '1. The Rat Race (24 Tiles)'}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
            {sl
              ? 'Zgradi pasivni dohodek s Priložnostmi (nepremičnine, podjetja, borza, projekti), izogibaj se Razvadam in vzdrži 2 zaporedna Plačilna dneva nad stroški.'
              : 'Build passive cash flow through Deals (real estate, businesses, stocks, projects), avoid Pleasedads, and cover all expenses on 2 Paydays in a row.'}
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8900A]/12 text-[#C8900A] dark:bg-[#F1BA3C]/15 dark:text-[#F1BA3C]">
            <Building2 className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
            {sl ? '2. Krog svobode (16 zlatih polj)' : '2. Freedom Ring (16 Gold Tiles)'}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
            {sl
              ? 'Zlati plačilni dan izplača 12× tvojega prostega toka! Zmagaš, ko dosežeš Oceno svobode 100 (pasivni = 3× stroški) ALI kupiš svoje Sanje (120k–500k €).'
              : 'Freedom Payday pays 12× your free cash flow! Win by reaching Freedom Score 100 (passive = 3× expenses) OR buying your chosen Dream (€120k–€500k).'}
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D6457F]/12 text-[#D6457F]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
            {sl ? '3. Karma kartice & Šolski način' : '3. Karma Cards & Classroom Mode'}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
            {sl
              ? '10 % donacija na Dobrodelnosti prinese Karma kartico za zaščito pred Šoki. V razredu vklopi Kratko igro (~25 min) in skupno Kodo scenarija.'
              : 'A 10% Charity donation earns a Karma card to shield against Shocks. For school sessions, pick Short Game (~25 min) and a shared Scenario Code.'}
          </p>
        </div>
      </section>
    </div>
  );
};
