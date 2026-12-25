import { Zn } from './components/Zn';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  BookOpen,
  Coins,
  Copy,
  Flame,
  Gamepad2,
  Home,
  LayoutDashboard,
  Moon,
  Package,
  Play,
  RotateCcw,
  ShoppingBag,
  Sun,
  X,
} from 'lucide-react';
import { AmbientAudioControl } from './components/AmbientAudioControl';
import { MouseGlasses, RatescapeBrandLogo } from './components/BrandVisuals';
import { CelebrationBurst } from './components/CelebrationBurst';
import { DashboardView } from './components/DashboardView';
import { GameView } from './components/GameView';
import { HomeView } from './components/HomeView';
import { SchoolView } from './components/SchoolView';
import { ShowcaseView } from './components/ShowcaseView';
import { StoreView } from './components/StoreView';
import { ambientMusic, type AmbientPresetId } from './data/ambientMusic';
import type { AcademyModule } from './data/curriculum';
import {
  connectRXCloud,
  getRXAccountSnapshot,
  mountRXLoginSlots,
  signInWithRXCloud,
  syncRXCloudNow,
  type RXAccountSnapshot,
} from './data/rxCloud';
import { UI_TEXT } from './data/i18n';
import { getLooks, openRxShop, rxEarn, setRxHost, type RxLooks } from './data/rx';
import {
  readActiveGameSave,
  readGameProgress,
  unlockGameKnowledgeCards,
  type RatescapeActiveSave,
  type RatescapeGameProgress,
} from './data/knowledgeAlbum';
import {
  ACADEMY_STORAGE_KEY,
  computeMonthlyMetrics,
  createDefaultState,
  getLevelInfo,
  loadAcademyState,
  saveAcademyState,
  type AcademyState,
  type StoreItem,
  type Transaction,
} from './data/store';

type MainTab = 'home' | 'dashboard' | 'school' | 'store' | 'game' | 'showcase';

interface ToastMessage {
  id: number;
  text: string;
  undoLabel?: string;
  onUndo?: () => void;
}

export default function App() {
  const [state, setState] = useState<AcademyState>(() => loadAcademyState());
  const [activeTab, setActiveTab] = useState<MainTab>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const view = params.get('view');
      const hash = window.location.hash.toLowerCase();
      if (view === 'showcase' || hash === '#showcase' || hash === '#predstavitev') return 'showcase';
      if (view === 'game' || hash === '#game') return 'game';
      if (view === 'school' || hash === '#school') return 'school';
      if (view === 'dashboard' || hash === '#dashboard') return 'dashboard';
      if (view === 'store' || hash === '#store') return 'store';
    } catch {
      // Ignore URL parsing errors
    }
    return 'home';
  });
  const [gameProgress, setGameProgress] = useState<RatescapeGameProgress>(() => readGameProgress());
  const [activeSave, setActiveSave] = useState<RatescapeActiveSave | null>(() => readActiveGameSave());
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [templateModal, setTemplateModal] = useState<StoreItem | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  // Calm meditative ambient music & celebration state
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.32);
  const [musicPreset, setMusicPreset] = useState<AmbientPresetId>('calm');
  const [celebrationKey, setCelebrationKey] = useState(0);
  const resumeMusicAfterGameRef = useRef(false);

  // Unified RAXDEV Cloud (rx-cloud.js) account state
  const [rxAccount, setRxAccount] = useState<RXAccountSnapshot>(() => getRXAccountSnapshot());
  const [authBusy, setAuthBusy] = useState(false);

  // RAXDEV shop: what is switched on
  const [looks, setLooks] = useState<RxLooks>(() => getLooks());

  const lang = state.lang;
  const sl = lang === 'sl';

  const showToast = useCallback((text: string, undoLabel?: string, onUndo?: () => void) => {
    const id = Date.now();
    setToast({ id, text, undoLabel, onUndo });
    window.setTimeout(() => {
      setToast((curr) => (curr && curr.id === id ? null : curr));
    }, 4500);
  }, []);

  useEffect(() => {
    setRxHost({
      toast: showToast,
      lostStreak: () => loadAcademyState().lostStreak,
      restoreStreak: () => {
        const saved = loadAcademyState();
        const next = { ...saved, streak: saved.lostStreak + saved.streak, lostStreak: 0 };
        saveAcademyState(next);
        setState(next);
      },
      onLooks: setLooks,
    });
    return () => setRxHost(null);
  }, [showToast]);

  // Always navigate cleanly & scroll to top (logo ALWAYS takes user to Home start page)
  const navigateTo = useCallback((tab: MainTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Sync dark mode, gold board theme, and localStorage (automatically synced by RAXDEV Cloud)
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', state.dark);
    root.classList.toggle('theme-gold', state.boardTheme === 'gold');
    root.lang = state.lang;
    saveAcademyState(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.classList.toggle('theme-emerald', looks.emerald);
  }, [looks.emerald]);

  // Connect official RAXDEV Cloud (rx-cloud.js) — identical account & app-switcher across all RAXDEV apps
  useEffect(() => {
    const unsub = connectRXCloud(
      (snap) => {
        setRxAccount(snap);
      },
      () => {
        // Reload local state immediately when RAXDEV Cloud restores from cloud
        setState(loadAcademyState());
        setGameProgress(readGameProgress());
        setActiveSave(readActiveGameSave());
      }
    );
    mountRXLoginSlots();
    return unsub;
  }, []);

  const refreshGameSync = useCallback(() => {
    setGameProgress(readGameProgress());
    setActiveSave(readActiveGameSave());
    void syncRXCloudNow().catch(() => undefined);
  }, []);

  useEffect(() => {
    const onFocus = () => {
      setGameProgress(readGameProgress());
      setActiveSave(readActiveGameSave());
    };
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key.startsWith('ratescape-')) {
        setGameProgress(readGameProgress());
        setActiveSave(readActiveGameSave());
      }
    };
    window.addEventListener('focus', onFocus);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const handleGoogleSignIn = async () => {
    if (authBusy) return;
    setAuthBusy(true);
    try {
      await signInWithRXCloud();
    } catch {
      showToast(
        sl
          ? 'RAXDEV oblak se še nalaga. Poskusi znova čez trenutek.'
          : 'RAXDEV Cloud is still loading. Please try again in a moment.'
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const metrics = useMemo(() => computeMonthlyMetrics(state), [state]);
  const levelInfo = useMemo(() => getLevelInfo(state.xp + gameProgress.xp), [state.xp, gameProgress.xp]);
  const unlockedCardsCount = Object.keys(gameProgress.cards).length;

  // Ambient meditative music controls (auto-pauses when live RATESCAPE board is open)
  useEffect(() => {
    return () => {
      ambientMusic.stop();
    };
  }, []);

  const handleToggleMusic = useCallback(async () => {
    if (musicPlaying) {
      ambientMusic.stop();
      setMusicPlaying(false);
    } else {
      ambientMusic.setVolume(musicVolume);
      ambientMusic.setPreset(musicPreset);
      const started = await ambientMusic.start();
      setMusicPlaying(started);
    }
  }, [musicPlaying, musicVolume, musicPreset]);

  const handleChangeMusicVolume = useCallback((v: number) => {
    setMusicVolume(v);
    ambientMusic.setVolume(v);
  }, []);

  const handleChangeMusicPreset = useCallback(
    async (id: AmbientPresetId) => {
      setMusicPreset(id);
      ambientMusic.setPreset(id);
      if (!musicPlaying) {
        ambientMusic.setVolume(musicVolume);
        const started = await ambientMusic.start();
        setMusicPlaying(started);
      }
    },
    [musicPlaying, musicVolume]
  );

  const handleGamePlayingChange = useCallback((playing: boolean) => {
    if (playing && ambientMusic.isPlaying()) {
      resumeMusicAfterGameRef.current = true;
      ambientMusic.stop();
      setMusicPlaying(false);
    } else if (!playing && resumeMusicAfterGameRef.current) {
      resumeMusicAfterGameRef.current = false;
      void ambientMusic.start().then((ok) => setMusicPlaying(ok));
    }
  }, []);

  const triggerCelebration = useCallback(() => {
    setCelebrationKey((k) => k + 1);
  }, []);

  // Handlers
  const handleCompleteIQQuiz = (score: number, total: number) => {
    const firstTime = state.iqQuizScore === null;
    setState((prev) => ({
      ...prev,
      iqQuizScore: Math.max(prev.iqQuizScore ?? 0, score),
      xp: prev.xp + (firstTime ? 60 : 15),
      coins: prev.coins + (firstTime ? 30 : 5),
    }));
    const { progress, newlyUnlocked } = unlockGameKnowledgeCards(['cashflow', 'apr'], 'academy');
    setGameProgress(progress);
    if (firstTime) rxEarn.iqTest();
    rxEarn.cards(newlyUnlocked.length);
    if (score >= 3) triggerCelebration();
    showToast(
      sl
        ? `Finančni IQ: ${score}/${total} · +${firstTime ? 60 : 15} XP`
        : `Financial IQ: ${score}/${total} · +${firstTime ? 60 : 15} XP`
    );
  };

  const handleSaveBaseline = (monthlyIncome: number, monthlyCosts: number, monthlyPassive: number) => {
    setState((prev) => ({
      ...prev,
      useDemo: false,
      baseline: { monthlyIncome, monthlyCosts, monthlyPassive },
      xp: prev.xp + 20,
    }));
    navigateTo('dashboard');
    showToast(sl ? 'Osnovne številke shranjene na tvojo ploščo!' : 'Baseline numbers saved to your Dashboard!');
  };

  const handleToggleDemo = () => {
    setState((prev) => ({ ...prev, useDemo: !prev.useDemo }));
    showToast(
      state.useDemo
        ? sl
          ? 'Preklopljeno na tvoje osebne podatke.'
          : 'Switched to your personal data.'
        : sl
          ? 'Naloženi demo podatki za preizkus.'
          : 'Loaded demo dataset.'
    );
  };

  const handleAddOrUpdateTx = (tx: Transaction, isEdit: boolean) => {
    setState((prev) => {
      const nextTxs = isEdit
        ? prev.transactions.map((t) => (t.id === tx.id ? tx : t))
        : [tx, ...prev.transactions];
      return {
        ...prev,
        useDemo: false,
        transactions: nextTxs,
        xp: isEdit ? prev.xp : prev.xp + 10,
      };
    });
    showToast(
      isEdit
        ? sl
          ? 'Transakcija posodobljena.'
          : 'Transaction updated.'
        : sl
          ? 'Transakcija dodana (+10 XP).'
          : 'Transaction saved (+10 XP).'
    );
  };

  const handleDeleteTx = (tx: Transaction) => {
    setState((prev) => ({
      ...prev,
      transactions: prev.transactions.filter((t) => t.id !== tx.id),
    }));
    showToast(
      sl ? `Izbrisano: ${tx.title}` : `Deleted: ${tx.title}`,
      sl ? 'Razveljavi' : 'Undo',
      () => {
        setState((prev) => ({
          ...prev,
          transactions: [tx, ...prev.transactions],
        }));
      }
    );
  };

  const handleUpdateLimit = (category: string, newLimit: number) => {
    setState((prev) => ({
      ...prev,
      limits: prev.limits.map((l) => (l.category === category ? { ...l, limit: newLimit } : l)),
    }));
    showToast(sl ? 'Mesečna omejitev posodobljena.' : 'Monthly spending cap updated.');
  };

  const handleCompleteDailyChallenge = (challengeKey: string) => {
    if (state.completedChallenges.includes(challengeKey)) return;
    setState((prev) => ({
      ...prev,
      completedChallenges: [...prev.completedChallenges, challengeKey],
      xp: prev.xp + 30,
      coins: prev.coins + 20,
    }));
    rxEarn.challenge();
    triggerCelebration();
    showToast(sl ? 'Dnevni izziv opravljen! +30 XP · +20 CC' : 'Daily challenge complete! +30 XP · +20 CC');
  };

  const handleCompleteModule = (mod: AcademyModule) => {
    const alreadyDone = state.completedModules.includes(mod.id);
    const { progress, newlyUnlocked } = unlockGameKnowledgeCards(mod.unlocksCards, 'academy');
    setGameProgress(progress);
    rxEarn.cards(newlyUnlocked.length);

    if (!alreadyDone) {
      rxEarn.module();
      if (state.completedModules.length + 1 >= 5) rxEarn.allModules();
      setState((prev) => ({
        ...prev,
        completedModules: [...prev.completedModules, mod.id],
        xp: prev.xp + mod.rewardXP,
        coins: prev.coins + mod.rewardCoins,
      }));
      triggerCelebration();
      showToast(
        sl
          ? `Modul ${mod.order} opravljen! +${mod.rewardXP} XP, +${mod.rewardCoins} CC, +${newlyUnlocked.length} kartic`
          : `Module ${mod.order} passed! +${mod.rewardXP} XP, +${mod.rewardCoins} CC, +${newlyUnlocked.length} cards`
      );
    } else {
      showToast(sl ? 'Kviz uspešno ponovljen!' : 'Module quiz passed again!');
    }
  };

  const handleStudyCard = (cardId: string) => {
    const { progress, newlyUnlocked } = unlockGameKnowledgeCards([cardId], 'study');
    setGameProgress(progress);
    if (newlyUnlocked.length > 0) {
      rxEarn.cards(newlyUnlocked.length);
      setState((prev) => ({ ...prev, xp: prev.xp + 15, coins: prev.coins + 5 }));
      showToast(
        sl
          ? 'Kartica odklenjena in sinhronizirana z igro RATESCAPE! (+15 XP)'
          : 'Card unlocked and synced with RATESCAPE! (+15 XP)'
      );
    }
  };

  const handleBuyItem = (item: StoreItem) => {
    if (state.coins < item.cost || state.unlockedItems.includes(item.id)) return;
    setState((prev) => ({
      ...prev,
      coins: prev.coins - item.cost,
      unlockedItems: [...prev.unlockedItems, item.id],
      boardTheme: item.kind === 'theme' && item.themeKey ? item.themeKey : prev.boardTheme,
      activeBadge: item.kind === 'badge' && item.badgeIcon ? item.badgeIcon : prev.activeBadge,
    }));
    showToast(sl ? `Odklenjeno: ${item.title.sl}` : `Unlocked: ${item.title.en}`);
  };

  const handleCopyTemplate = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(sl ? 'Predloga kopirana v odložišče!' : 'Template copied to clipboard!');
    } catch {
      showToast(sl ? 'Označi in kopiraj besedilo ročno.' : 'Please select and copy the text manually.');
    }
  };

  const handleResetAcademyData = () => {
    localStorage.removeItem(ACADEMY_STORAGE_KEY);
    setState(createDefaultState());
    setConfirmResetOpen(false);
    showToast(
      sl
        ? 'Podatki akademije so ponastavljeni (napredek igre ostane ohranjen).'
        : 'Academy data reset (board game progress preserved).'
    );
  };

  const navItems: { id: MainTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: UI_TEXT.nav.home[lang], icon: Home },
    { id: 'dashboard', label: UI_TEXT.nav.dashboard[lang], icon: LayoutDashboard },
    { id: 'school', label: UI_TEXT.nav.school[lang], icon: BookOpen },
    { id: 'store', label: UI_TEXT.nav.store[lang], icon: ShoppingBag },
    { id: 'showcase', label: UI_TEXT.nav.showcase[lang], icon: Package },
  ];

  const mobileNavItems = navItems.filter((item) => item.id !== 'showcase');

  return (
    <MouseGlasses.Provider value={looks.glasses}>
    <div className="min-h-screen text-[#161A17] transition-colors dark:text-[#F2EFE7]">
      <CelebrationBurst triggerKey={celebrationKey} />

      {/* STRICT 3-ZONE TOP BAR CONTRACT: Exact RATESCAPE Logo (always -> Home) | 5 Nav Links | 1 Primary CTA */}
      <header className="sticky top-0 z-40 border-b border-[#DDD2BC] bg-[#FFFDF8]/92 backdrop-blur-md dark:border-[#2B3631] dark:bg-[#131916]/92">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Zone 1: Authentic RATESCAPE Logo — ALWAYS navigates to Start Page */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            aria-label={sl ? 'Ratescape Academy — na začetno stran' : 'Ratescape Academy — go to start page'}
            className="flex items-center text-left transition-opacity hover:opacity-95"
          >
            <RatescapeBrandLogo
              mood={metrics.escapePct >= 100 ? 'freedom' : 'happy'}
              accent={state.boardTheme === 'gold' ? 'gold' : 'green'}
              badge={state.activeBadge}
              size="md"
              showAcademy
            />
          </a>

          {/* Zone 2: Primary navigation (desktop) */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`rounded-xl px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-[#EDE5D4] text-[#14875B] dark:bg-[#1E2723] dark:text-[#3DCB8F]'
                      : 'text-[#4B534E] hover:bg-[#EDE5D4]/60 hover:text-[#161A17] dark:text-[#B4BEB8] dark:hover:bg-[#1E2723]/60 dark:hover:text-[#F2EFE7]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <button
            type="button"
            onClick={() => {
              refreshGameSync();
              navigateTo('game');
            }}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold whitespace-nowrap shadow-xs transition-all sm:px-4 sm:text-sm ${
              activeTab === 'game'
                ? 'bg-[#161A17] text-white dark:bg-[#F2EFE7] dark:text-[#0E1311]'
                : 'bg-[#E8700E] text-white shadow-[#E8700E]/20 hover:bg-[#CC5F07]'
            }`}
          >
            <Play className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="sm:hidden">{sl ? 'Igraj' : 'Play'}</span>
            <span className="hidden sm:inline">{UI_TEXT.nav.playGame[lang]}</span>
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main id="top" className="mx-auto max-w-6xl px-4 pt-5 pb-24 sm:px-6 md:pb-16">
        {/* Compact Workspace Utility, Google Account & Progress Ribbon */}
        <div className="surface-card mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-bold">
            <span className="inline-flex items-center gap-2 text-[#14875B] dark:text-[#3DCB8F]">
              <span className="font-display">
                {UI_TEXT.workspaceBar.level[lang]} {levelInfo.level}
              </span>
              <span className="inline-block h-1.5 w-16 overflow-hidden rounded-full bg-[#EDE5D4] dark:bg-[#1E2723]">
                <span
                  className="block h-full bg-[#14875B] transition-all duration-300 dark:bg-[#3DCB8F]"
                  style={{ width: `${levelInfo.pct}%` }}
                />
              </span>
              <span className="tabular-nums text-[#5B625D] dark:text-[#A2ACA6]">
                {state.xp + gameProgress.xp} XP
              </span>
            </span>

            <span className="inline-flex items-center gap-1 tabular-nums text-[#C8900A] dark:text-[#F1BA3C]">
              <Coins className="h-3.5 w-3.5" />
              {state.coins} CC
            </span>

            {looks.ready && (
              <button
                type="button"
                onClick={openRxShop}
                className="inline-flex items-center gap-1 text-[#14875B] hover:underline dark:text-[#3DCB8F]"
              >
                <Zn t="💎" />
                {sl ? 'RX trgovina' : 'RX shop'}
              </button>
            )}

            <span className="inline-flex items-center gap-1 tabular-nums text-[#E8700E] dark:text-[#FF9A3D]">
              <Flame className="h-3.5 w-3.5" />
              {state.streak} {UI_TEXT.workspaceBar.streak[lang]}
            </span>

            <button
              type="button"
              onClick={() => navigateTo('school')}
              className="inline-flex items-center gap-1 tabular-nums text-[#2B63C9] hover:underline dark:text-[#5C96FF]"
            >
              <Award className="h-3.5 w-3.5" />
              {UI_TEXT.workspaceBar.albumSynced[lang]}: {unlockedCardsCount}/27
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Official RAXDEV Cloud (rx-cloud.js) Compact Circular Google G & Account Hub */}
            <span className="rxl inline-flex items-center" data-rx-login="" />
            {!rxAccount.ready && (
              <button
                type="button"
                disabled={authBusy}
                onClick={handleGoogleSignIn}
                title={sl ? 'Prijava z Google (RAXDEV)' : 'Sign in with Google (RAXDEV)'}
                aria-label={sl ? 'Prijava z Google' : 'Sign in with Google'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD2BC] bg-[#FFFDF8] shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md disabled:opacity-60 dark:border-[#2B3631] dark:bg-[#1E2723]"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
                  <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.29v3.1A12 12 0 0 0 12 24z" />
                  <path fill="#FBBC05" d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.29a12 12 0 0 0 0 10.78l3.99-3.1z" />
                  <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l3.99 3.1c.95-2.84 3.6-4.96 6.72-4.96z" />
                </svg>
              </button>
            )}

            {/* Calm Meditative Ambient Music & Focus Timer */}
            <AmbientAudioControl
              lang={lang}
              playing={musicPlaying}
              volume={musicVolume}
              preset={musicPreset}
              onTogglePlay={() => void handleToggleMusic()}
              onChangeVolume={handleChangeMusicVolume}
              onChangePreset={(id) => void handleChangeMusicPreset(id)}
            />

            {/* Language Switcher */}
            <div className="inline-flex rounded-xl border border-[#DDD2BC] p-0.5 dark:border-[#2B3631]">
              {(['sl', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, lang: code }))}
                  className={`rounded-lg px-2 py-0.5 text-xs font-bold uppercase transition-colors ${
                    state.lang === code
                      ? 'bg-[#161A17] text-white dark:bg-[#F2EFE7] dark:text-[#0E1311]'
                      : 'text-[#5B625D] hover:text-[#161A17] dark:text-[#A2ACA6]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Light/Dark Toggle */}
            <button
              type="button"
              onClick={() => setState((prev) => ({ ...prev, dark: !prev.dark }))}
              className="inline-flex items-center gap-1 rounded-xl border border-[#DDD2BC] px-2.5 py-1 font-bold text-[#4B534E] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:text-[#B4BEB8] dark:hover:bg-[#1E2723]"
            >
              {state.dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{state.dark ? UI_TEXT.workspaceBar.lightMode[lang] : UI_TEXT.workspaceBar.darkMode[lang]}</span>
            </button>
          </div>
        </div>

        {/* Active View with crisp understated motion transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            {activeTab === 'home' && (
              <HomeView
                state={state}
                rxAccount={rxAccount}
                authBusy={authBusy}
                gameProgress={gameProgress}
                activeSave={activeSave}
                metrics={metrics}
                onNavigate={(tab) => {
                  if (tab === 'game') refreshGameSync();
                  navigateTo(tab);
                }}
                onGoogleSignIn={handleGoogleSignIn}
                onCompleteIQQuiz={handleCompleteIQQuiz}
                onSaveBaseline={handleSaveBaseline}
              />
            )}

            {activeTab === 'dashboard' && (
              <DashboardView
                state={state}
                metrics={metrics}
                onToggleDemo={handleToggleDemo}
                onAddOrUpdateTx={handleAddOrUpdateTx}
                onDeleteTx={handleDeleteTx}
                onUpdateLimit={handleUpdateLimit}
                onCompleteDailyChallenge={handleCompleteDailyChallenge}
              />
            )}

            {activeTab === 'school' && (
              <SchoolView
                state={state}
                gameProgress={gameProgress}
                onCompleteModule={handleCompleteModule}
                onStudyCard={handleStudyCard}
                onOpenGame={() => {
                  refreshGameSync();
                  navigateTo('game');
                }}
              />
            )}

            {activeTab === 'store' && (
              <StoreView
                state={state}
                gameProgress={gameProgress}
                metrics={metrics}
                onBuyItem={handleBuyItem}
                onActivateTheme={(theme) => setState((prev) => ({ ...prev, boardTheme: theme }))}
                onActivateBadge={(badge) => setState((prev) => ({ ...prev, activeBadge: badge }))}
                onOpenTemplate={(item) => setTemplateModal(item)}
                onOpenRxShop={looks.ready ? openRxShop : undefined}
              />
            )}

            {activeTab === 'game' && (
              <GameView
                lang={lang}
                gameProgress={gameProgress}
                activeSave={activeSave}
                onRefreshSync={refreshGameSync}
                onOpenAlbum={() => navigateTo('school')}
                onGamePlayingChange={handleGamePlayingChange}
              />
            )}

            {activeTab === 'showcase' && (
              <ShowcaseView
                lang={lang}
                gameProgress={gameProgress}
                onNavigate={(tab) => {
                  if (tab === 'game') refreshGameSync();
                  navigateTo(tab);
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#DDD2BC] pt-6 text-xs text-[#5B625D] dark:border-[#2B3631] dark:text-[#A2ACA6]">
          <p>
            <strong className="text-[#161A17] dark:text-[#F2EFE7]">Ratescape Academy</strong> ·{' '}
            {rxAccount.user
              ? sl
                ? 'Sinhronizirano z enotnim RAXDEV računom in družabno igro RATESCAPE.'
                : 'Synced with your unified RAXDEV account and the RATESCAPE board game.'
              : sl
                ? 'Spremljevalec družabne igre RATESCAPE. Prijavi se z RAXDEV Google računom za shranjevanje v oblak.'
                : 'Companion to the RATESCAPE board game. Sign in with your RAXDEV Google account for cloud sync.'}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('showcase')}
              className="inline-flex items-center gap-1 font-semibold text-[#14875B] hover:underline dark:text-[#3DCB8F]"
            >
              <Package className="h-3.5 w-3.5" />
              {sl ? 'Predstavitev paketa' : 'Product Showcase'}
            </button>
            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="inline-flex items-center gap-1 font-semibold hover:text-[#D93D26]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {sl ? 'Ponastavi lokalne podatke' : 'Reset local data'}
            </button>
          </div>
        </footer>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#DDD2BC] bg-[#FFFDF8]/95 py-1.5 backdrop-blur-md md:hidden dark:border-[#2B3631] dark:bg-[#131916]/95"
        aria-label="Mobile navigation"
      >
        {[
          ...mobileNavItems,
          { id: 'game' as const, label: sl ? 'Igra' : 'Game', icon: Gamepad2 },
        ].map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.id === 'game') refreshGameSync();
                navigateTo(item.id);
              }}
              className={`flex flex-col items-center gap-0.5 py-1 text-[11px] font-bold ${
                active
                  ? 'text-[#14875B] dark:text-[#3DCB8F]'
                  : 'text-[#5B625D] dark:text-[#A2ACA6]'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Template Copy Modal */}
      {templateModal && templateModal.templateContent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="surface-card w-full max-w-xl rounded-2xl p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
                  {templateModal.title[lang]}
                </h3>
                <p className="mt-0.5 text-xs text-[#5B625D] dark:text-[#A2ACA6]">
                  {sl
                    ? 'Kopiraj in prilepi neposredno v Excel, Google Sheets ali Notion.'
                    : 'Copy and paste directly into Excel, Google Sheets, or Notion.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTemplateModal(null)}
                aria-label="Close"
                className="rounded-lg p-1 text-[#5B625D] hover:bg-[#EDE5D4] dark:hover:bg-[#1E2723]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <pre className="surface-inset mt-4 max-h-72 overflow-auto rounded-xl p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-[#161A17] dark:text-[#F2EFE7]">
              {templateModal.templateContent[lang]}
            </pre>

            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setTemplateModal(null)}
                className="rounded-xl border border-[#DDD2BC] px-4 py-2 text-xs font-semibold text-[#161A17] dark:border-[#2B3631] dark:text-[#F2EFE7]"
              >
                {sl ? 'Zapri' : 'Close'}
              </button>
              <button
                type="button"
                onClick={() => handleCopyTemplate(templateModal.templateContent![lang])}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#14875B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F6E49]"
              >
                <Copy className="h-3.5 w-3.5" />
                {sl ? 'Kopiraj predlogo' : 'Copy Template'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Reset Modal */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="surface-card w-full max-w-md rounded-2xl p-6 shadow-2xl">
            <h3 className="font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
              {sl ? 'Ponastavi lokalne podatke akademije?' : 'Reset Local Academy Data?'}
            </h3>
            <p className="mt-2 text-sm text-[#4B534E] dark:text-[#B4BEB8]">
              {sl
                ? 'To izbriše tvoje lokalne transakcije, kvize in CashCoine v brskalniku. Tvoje shranjene igre in kartice v igri RATESCAPE ostanejo nedotaknjene.'
                : 'This clears local Academy transactions, quizzes, and CashCoins in this browser. Your saved RATESCAPE games and cards remain intact.'}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="rounded-xl border border-[#DDD2BC] px-4 py-2 text-xs font-semibold text-[#161A17] dark:border-[#2B3631] dark:text-[#F2EFE7]"
              >
                {sl ? 'Prekliči' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={handleResetAcademyData}
                className="rounded-xl bg-[#D93D26] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B8301B]"
              >
                {sl ? 'Da, ponastavi' : 'Yes, reset'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-4 bottom-20 z-50 flex items-center gap-3 rounded-xl bg-[#161A17] px-4 py-3 text-sm font-medium text-white shadow-xl md:bottom-6 dark:bg-[#F2EFE7] dark:text-[#0E1311]">
          <span>{toast.text}</span>
          {toast.onUndo && toast.undoLabel && (
            <button
              type="button"
              onClick={() => {
                toast.onUndo?.();
                setToast(null);
              }}
              className="font-bold text-[#FF9A3D] hover:underline dark:text-[#E8700E]"
            >
              {toast.undoLabel}
            </button>
          )}
        </div>
      )}
    </div>
    </MouseGlasses.Provider>
  );
}
