import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  Gamepad2,
  GraduationCap,
  Lock,
  Sparkles,
  Users,
  XCircle,
} from 'lucide-react';
import { ACADEMY_MODULES, type AcademyModule } from '../data/curriculum';
import { UI_TEXT, formatEUR } from '../data/i18n';
import {
  ALBUM_CHAPTERS,
  KNOWLEDGE_CARDS,
  type AlbumChapterId,
  type Lang,
  type RatescapeGameProgress,
} from '../data/knowledgeAlbum';
import type { AcademyState } from '../data/store';

interface SchoolViewProps {
  state: AcademyState;
  gameProgress: RatescapeGameProgress;
  onCompleteModule: (mod: AcademyModule) => void;
  onStudyCard: (cardId: string) => void;
  onOpenGame: () => void;
}

type SchoolTab = 'modules' | 'lab' | 'album' | 'teachers';
type LabDealKind = 're' | 'biz' | 'stock' | 'proj';

const CHAPTER_COLORS: Record<AlbumChapterId, string> = {
  money: '#14875B',
  invest: '#2B63C9',
  markets: '#C8900A',
};

export const SchoolView: React.FC<SchoolViewProps> = ({
  state,
  gameProgress,
  onCompleteModule,
  onStudyCard,
  onOpenGame,
}) => {
  const lang: Lang = state.lang;
  const sl = lang === 'sl';

  const [subTab, setSubTab] = useState<SchoolTab>('modules');
  const [activeModId, setActiveModId] = useState<string>(ACADEMY_MODULES[0].id);

  // Module quiz answers keyed by moduleId -> questionIdx -> optionIdx
  const [answers, setAnswers] = useState<Record<string, Record<number, number>>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<Record<string, boolean>>({});

  // Knowledge Album filter
  const [albumChapter, setAlbumChapter] = useState<'all' | AlbumChapterId>('all');
  const [albumFilter, setAlbumFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  // Deal ROI Lab state
  const [labKind, setLabKind] = useState<LabDealKind>('re');
  const [reDown, setReDown] = useState(6000);
  const [reRent, setReRent] = useState(520);
  const [reCosts, setReCosts] = useState(310);
  const [bizPrice, setBizPrice] = useState(4500);
  const [bizProfit, setBizProfit] = useState(360);
  const [bizSalary, setBizSalary] = useState(1500);
  const [bizUseManager, setBizUseManager] = useState(true);
  const [projPaydayCost, setProjPaydayCost] = useState(1200);
  const [projBaseFlow, setProjBaseFlow] = useState(260);
  const [projRoll, setProjRoll] = useState<'slow' | 'solid' | 'hit'>('solid');
  const [divPrice, setDivPrice] = useState(40);
  const [divYieldMonthly, setDivYieldMonthly] = useState(0.35);
  const [divShares, setDivShares] = useState(100);

  const activeMod = ACADEMY_MODULES.find((m) => m.id === activeModId) || ACADEMY_MODULES[0];
  const modAnswers = answers[activeMod.id] || {};
  const isModSubmitted = Boolean(submittedQuiz[activeMod.id]);
  const isModCompleted = state.completedModules.includes(activeMod.id);

  const unlockedCardIds = Object.keys(gameProgress.cards);

  const handlePickAnswer = (qIdx: number, optIdx: number) => {
    if (isModSubmitted) return;
    setAnswers((prev) => ({
      ...prev,
      [activeMod.id]: {
        ...(prev[activeMod.id] || {}),
        [qIdx]: optIdx,
      },
    }));
  };

  const handleSubmitModQuiz = () => {
    setSubmittedQuiz((prev) => ({ ...prev, [activeMod.id]: true }));
    const correctCount = activeMod.quiz.reduce(
      (sum, q, idx) => sum + (modAnswers[idx] === q.correct ? 1 : 0),
      0
    );
    if (correctCount >= 2) {
      onCompleteModule(activeMod);
    }
  };

  const handleRetryModQuiz = () => {
    setSubmittedQuiz((prev) => ({ ...prev, [activeMod.id]: false }));
    setAnswers((prev) => ({ ...prev, [activeMod.id]: {} }));
  };

  // Deal Lab calculations
  const reNetMonthly = reRent - reCosts;
  const reAnnualROI = reDown > 0 ? Math.round(((reNetMonthly * 12) / reDown) * 100) : 0;
  const rePaybackYears = reNetMonthly > 0 ? (reDown / (reNetMonthly * 12)).toFixed(1) : '∞';

  const bizPassive = bizUseManager ? Math.round(bizProfit * 0.6) : bizProfit;
  const bizSalaryCut = bizUseManager ? 0 : Math.round(bizSalary * 0.15);
  const bizNetImpact = bizPassive - bizSalaryCut;
  const bizROI = bizPrice > 0 ? Math.round(((bizNetImpact * 12) / bizPrice) * 100) : 0;

  const projTotalCost = projPaydayCost * 3;
  const projMult = projRoll === 'slow' ? 0.3 : projRoll === 'solid' ? 1 : 2;
  const projFlow = Math.round(projBaseFlow * projMult);
  const projROI = projTotalCost > 0 ? Math.round(((projFlow * 12) / projTotalCost) * 100) : 0;

  const divCapital = divPrice * divShares;
  const divMonthly = Math.round(divYieldMonthly * divShares);
  const divAnnualYield = divCapital > 0 ? Number((((divMonthly * 12) / divCapital) * 100).toFixed(1)) : 0;

  const activeDealROI =
    labKind === 're' ? reAnnualROI : labKind === 'biz' ? bizROI : labKind === 'stock' ? divAnnualYield : projROI;
  const dealMeterPct = Math.max(4, Math.min(100, Math.round((activeDealROI / 50) * 100)));
  const dealTier =
    activeDealROI <= 0
      ? { color: '#D93D26', label: sl ? 'Negativen tok (Obveznost)' : 'Negative cash flow (Liability)' }
      : activeDealROI < 12
        ? { color: '#E8700E', label: sl ? 'Zmeren donos' : 'Modest return' }
        : activeDealROI < 25
          ? { color: '#2B63C9', label: sl ? 'Solidna naložba' : 'Solid investment' }
          : { color: '#14875B', label: sl ? 'Vrhunska priložnost za beg' : 'High-yield escape accelerator' };

  const filteredCards = KNOWLEDGE_CARDS.filter((c) => {
    if (albumChapter !== 'all' && c.chapter !== albumChapter) return false;
    const isUnlocked = Boolean(gameProgress.cards[c.id]);
    if (albumFilter === 'unlocked' && !isUnlocked) return false;
    if (albumFilter === 'locked' && isUnlocked) return false;
    return true;
  });

  const chapterProgress = (['money', 'invest', 'markets'] as AlbumChapterId[]).map((ch) => {
    const cardsInCh = KNOWLEDGE_CARDS.filter((c) => c.chapter === ch);
    const owned = cardsInCh.filter((c) => Boolean(gameProgress.cards[c.id])).length;
    return { id: ch, total: cardsInCh.length, owned, pct: Math.round((owned / cardsInCh.length) * 100) };
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2B63C9] dark:text-[#5C96FF]">
            {sl ? 'Akademija finančne pismenosti' : 'Financial Mastery Curriculum'}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#161A17] sm:text-4xl dark:text-[#F2EFE7]">
            {UI_TEXT.school.title[lang]}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#5B625D] dark:text-[#A2ACA6]">
            {UI_TEXT.school.subtitle[lang]}
          </p>
        </div>

        <div className="surface-card flex items-center gap-4 rounded-xl px-4 py-2.5 text-xs font-bold tabular-nums">
          <span className="text-[#14875B] dark:text-[#3DCB8F]">
            {state.completedModules.length}/5 {sl ? 'modulov' : 'modules'}
          </span>
          <span className="text-[#DDD2BC] dark:text-[#2B3631]">|</span>
          <span className="text-[#C8900A] dark:text-[#F1BA3C]">
            {unlockedCardIds.length}/27 {sl ? 'kartic' : 'cards'}
          </span>
        </div>
      </div>

      {/* Tactile Sub-Navigation Bar */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'modules' as const, icon: BookOpen, label: UI_TEXT.school.tabModules[lang] },
          {
            id: 'lab' as const,
            icon: Calculator,
            label: sl ? 'Laboratorij priložnosti (ROI)' : 'Deal ROI Lab',
          },
          { id: 'album' as const, icon: Award, label: UI_TEXT.school.tabAlbum[lang] },
          { id: 'teachers' as const, icon: Users, label: UI_TEXT.school.tabTeachers[lang] },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                active
                  ? 'border-transparent bg-[#161A17] text-white shadow-sm dark:bg-[#F2EFE7] dark:text-[#0E1311]'
                  : 'border-[#DDD2BC] bg-[#FFFDF8] text-[#4B534E] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:bg-[#161D1A] dark:text-[#B4BEB8] dark:hover:bg-[#1E2723]'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: 5 ACADEMY MODULES */}
      {subTab === 'modules' && (
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          {/* Module rail */}
          <div className="space-y-3">
            {ACADEMY_MODULES.map((mod) => {
              const done = state.completedModules.includes(mod.id);
              const selected = mod.id === activeMod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModId(mod.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all ${
                    selected
                      ? 'surface-card border-[#14875B] ring-1 ring-[#14875B]/30 dark:border-[#3DCB8F] dark:ring-[#3DCB8F]/30'
                      : 'border-[#DDD2BC] bg-[#FFFDF8]/70 hover:bg-[#FFFDF8] dark:border-[#2B3631] dark:bg-[#161D1A]/65 dark:hover:bg-[#161D1A]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
                    <span>
                      {sl ? `Modul 0${mod.order}` : `Module 0${mod.order}`} · {mod.level[lang]}
                    </span>
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-[#14875B] dark:text-[#3DCB8F]" />
                    ) : (
                      <span>{mod.durationMin} min</span>
                    )}
                  </div>
                  <div className="mt-1.5 font-display text-base font-bold leading-snug text-[#161A17] dark:text-[#F2EFE7]">
                    {mod.title[lang]}
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs font-semibold text-[#5B625D] dark:text-[#A2ACA6]">
                    <span className="text-[#C8900A] dark:text-[#F1BA3C]">
                      +{mod.rewardXP} XP · +{mod.rewardCoins} CC
                    </span>
                    <span>
                      {sl
                        ? `${mod.unlocksCards.length} kartic`
                        : `${mod.unlocksCards.length} cards`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active module stage */}
          <div className="surface-card space-y-6 rounded-2xl p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-[#14875B] dark:text-[#3DCB8F]">
                <span>
                  {sl ? `Modul ${activeMod.order} od 5` : `Module ${activeMod.order} of 5`} ·{' '}
                  {activeMod.level[lang]} · {activeMod.durationMin} min
                </span>
                {isModCompleted && (
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4" />
                    {sl ? 'Opravljeno' : 'Completed'}
                  </span>
                )}
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#161A17] sm:text-3xl dark:text-[#F2EFE7]">
                {activeMod.title[lang]}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
                {activeMod.subtitle[lang]}
              </p>
            </div>

            {/* Key Ideas Grid */}
            <div>
              <h3 className="font-display text-base font-bold text-[#161A17] dark:text-[#F2EFE7]">
                {sl ? 'Ključna spoznanja' : 'Core Takeaways'}
              </h3>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {activeMod.keyIdeas[lang].map((idea, i) => (
                  <li
                    key={i}
                    className="surface-inset flex items-start gap-3 rounded-xl p-3.5 text-sm leading-relaxed text-[#2C332E] dark:text-[#D9E0DC]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#14875B]/15 font-display text-xs font-bold text-[#14875B] dark:bg-[#3DCB8F]/15 dark:text-[#3DCB8F]">
                      {i + 1}
                    </span>
                    <span>{idea}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Real Scenario + RATESCAPE Connection */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[#2B63C9]/30 bg-[#2B63C9]/8 p-4 dark:border-[#5C96FF]/30 dark:bg-[#5C96FF]/10">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#2B63C9] dark:text-[#5C96FF]">
                  {activeMod.scenarioTitle[lang]}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#161A17] dark:text-[#E2E8E5]">
                  {activeMod.scenarioBody[lang]}
                </p>
              </div>

              <div className="rounded-xl border border-[#E8700E]/35 bg-[#E8700E]/8 p-4 dark:border-[#FF9A3D]/35 dark:bg-[#FF9A3D]/10">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C75A04] dark:text-[#FF9A3D]">
                  <Gamepad2 className="h-4 w-4" />
                  {sl ? 'V igri RATESCAPE' : 'Inside RATESCAPE Game'}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#161A17] dark:text-[#E2E8E5]">
                  {activeMod.inGameConnection[lang]}
                </p>
                <div className="mt-3 border-t border-[#E8700E]/20 pt-2.5 text-xs font-semibold text-[#5B625D] dark:text-[#C8D0CB]">
                  {sl ? 'Odklepa kartice: ' : 'Unlocks Cards: '}
                  {activeMod.unlocksCards
                    .map((cid) => KNOWLEDGE_CARDS.find((k) => k.id === cid)?.title[lang] || cid)
                    .join(' · ')}
                </div>
              </div>
            </div>

            {/* Module 3-Question Quiz */}
            <div className="border-t border-[#DDD2BC] pt-6 dark:border-[#2B3631]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
                  {sl ? 'Mini preizkus znanja (2/3 za nagrado)' : 'Module Check (2/3 to pass)'}
                </h3>
                <span className="text-xs font-bold text-[#C8900A] dark:text-[#F1BA3C]">
                  +{activeMod.rewardXP} XP · +{activeMod.rewardCoins} CC
                </span>
              </div>

              <div className="mt-4 space-y-5">
                {activeMod.quiz.map((q, qIdx) => {
                  const picked = modAnswers[qIdx];
                  return (
                    <div key={qIdx} className="space-y-2">
                      <p className="text-sm font-bold text-[#161A17] dark:text-[#F2EFE7]">
                        {qIdx + 1}. {q.q[lang]}
                      </p>
                      <div className="space-y-1.5">
                        {q.options[lang].map((opt, optIdx) => {
                          const isSelected = picked === optIdx;
                          const isCorrect = optIdx === q.correct;
                          let cls =
                            'border-[#DDD2BC] bg-[#F4EFE4]/55 text-[#2C332E] hover:border-[#14875B]/50 hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:bg-[#0E1311] dark:text-[#D9E0DC]';
                          if (isModSubmitted) {
                            if (isCorrect) {
                              cls =
                                'border-[#14875B] bg-[#14875B]/12 text-[#0D5C3E] dark:border-[#3DCB8F] dark:text-[#9BE8C5]';
                            } else if (isSelected) {
                              cls =
                                'border-[#D93D26] bg-[#D93D26]/12 text-[#8F2112] dark:border-[#F0644E] dark:text-[#F9B4A9]';
                            }
                          } else if (isSelected) {
                            cls =
                              'border-[#14875B] bg-[#14875B]/12 text-[#161A17] dark:border-[#3DCB8F] dark:text-[#F2EFE7]';
                          }
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={isModSubmitted}
                              onClick={() => handlePickAnswer(qIdx, optIdx)}
                              className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all ${cls}`}
                            >
                              <span className="mt-0.5 shrink-0">
                                {isModSubmitted && isCorrect ? (
                                  <CheckCircle2 className="h-4 w-4 text-[#14875B] dark:text-[#3DCB8F]" />
                                ) : isModSubmitted && isSelected ? (
                                  <XCircle className="h-4 w-4 text-[#D93D26] dark:text-[#F0644E]" />
                                ) : (
                                  <span
                                    className={`inline-block h-4 w-4 rounded-full border ${
                                      isSelected
                                        ? 'border-[#14875B] bg-[#14875B] dark:border-[#3DCB8F] dark:bg-[#3DCB8F]'
                                        : 'border-current opacity-40'
                                    }`}
                                  />
                                )}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                      {isModSubmitted && (
                        <p className="text-xs leading-relaxed text-[#5B625D] dark:text-[#A2ACA6]">
                          {q.explain[lang]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {!isModSubmitted ? (
                  <button
                    type="button"
                    disabled={Object.keys(modAnswers).length < activeMod.quiz.length}
                    onClick={handleSubmitModQuiz}
                    className="rounded-xl bg-[#14875B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#14875B]/20 transition-all hover:bg-[#0F6E49] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#2AA876] dark:text-[#0B1913]"
                  >
                    {sl ? 'Preveri odgovore in odkleni kartice' : 'Submit answers & unlock cards'}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleRetryModQuiz}
                      className="rounded-xl border border-[#DDD2BC] px-4 py-2 text-sm font-semibold text-[#161A17] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:text-[#F2EFE7] dark:hover:bg-[#1E2723]"
                    >
                      {sl ? 'Ponovi kviz' : 'Retry quiz'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubTab('album')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#C8900A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#A87807]"
                    >
                      <Award className="h-4 w-4" />
                      {sl ? 'Poglej odklenjene kartice' : 'View unlocked cards'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE DEAL ROI LAB */}
      {subTab === 'lab' && (
        <section className="surface-card rounded-2xl p-6 sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
              {sl ? 'Laboratorij priložnosti (RATESCAPE Deal Lab)' : 'RATESCAPE Deal ROI Lab'}
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#5B625D] dark:text-[#A2ACA6]">
              {sl
                ? 'Premikaj drsnike in preizkusi matematiko vseh 4 vrst priložnosti iz igre RATESCAPE, preden vložiš pravi ali igralni denar.'
                : 'Adjust parameters and test the real math behind all 4 RATESCAPE Deal types before committing capital.'}
            </p>
          </div>

          {/* 4 Deal Type selector */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { id: 're' as const, label: sl ? 'Nepremičnina' : 'Real Estate' },
              { id: 'biz' as const, label: sl ? 'Podjetje (Sam vs. Vodja)' : 'Business (Solo vs. Mgr)' },
              { id: 'stock' as const, label: sl ? 'Dividendna delnica (DIVX)' : 'Dividend Stock (DIVX)' },
              { id: 'proj' as const, label: sl ? 'Lastni projekt (Zagon)' : 'Own Project (Launch)' },
            ].map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => setLabKind(k.id)}
                className={`rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-all ${
                  labKind === k.id
                    ? 'border-transparent bg-[#14875B] text-white shadow-sm dark:bg-[#2AA876] dark:text-[#0B1913]'
                    : 'border-[#DDD2BC] bg-[#F4EFE4] text-[#2C332E] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:bg-[#0E1311] dark:text-[#D9E0DC]'
                }`}
              >
                {k.label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left Stage: Deal Readout + Live Health Gauge */}
            <div className="surface-inset flex flex-col justify-between rounded-2xl p-6">
              <div className="space-y-5">
                {/* Live ROI Health Bar */}
                <div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span style={{ color: dealTier.color }}>{dealTier.label}</span>
                    <span className="tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
                      ROI: {activeDealROI}% / {sl ? 'leto' : 'yr'}
                    </span>
                  </div>
                  <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#DDD2BC] dark:bg-[#2B3631]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${dealMeterPct}%`, backgroundColor: dealTier.color }}
                    />
                  </div>
                </div>

                {labKind === 're' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-xl bg-[#FFFDF8] p-3.5 dark:bg-[#161D1A]">
                        <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                          {sl ? 'Mesečni tok' : 'Monthly flow'}
                        </div>
                        <div
                          className={`mt-1 font-display text-2xl font-bold tabular-nums ${
                            reNetMonthly >= 0 ? 'text-[#14875B] dark:text-[#3DCB8F]' : 'text-[#D93D26] dark:text-[#F0644E]'
                          }`}
                        >
                          {reNetMonthly >= 0 ? '+' : ''}
                          {formatEUR(reNetMonthly, lang)}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#FFFDF8] p-3.5 dark:bg-[#161D1A]">
                        <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                          Cash-on-Cash
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
                          {reAnnualROI}%
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#FFFDF8] p-3.5 dark:bg-[#161D1A]">
                        <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                          {sl ? 'Povratek' : 'Payback'}
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#C8900A] dark:text-[#F1BA3C]">
                          {rePaybackYears} {sl ? 'let' : 'yrs'}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-[#2C332E] dark:text-[#D9E0DC]">
                      {reNetMonthly <= 0
                        ? sl
                          ? 'POZOR — Negativen denarni tok! Ta nepremičnina deluje kot obveznost (vsak mesec ti jemlje denar), ne kot sredstvo.'
                          : 'ALERT — Negative cash flow! This property behaves like a liability, draining cash every month.'
                        : reAnnualROI >= 25
                          ? sl
                            ? 'ODLIČNA PRILOŽNOST — Visok Cash-on-Cash donos pospeši tvoj beg iz Podganje dirke! Preveri le, ali ti po pologu ostane rezerva.'
                            : 'STRONG DEAL — High Cash-on-Cash ROI rapidly accelerates your Rat Race escape! Keep an emergency cushion.'
                          : sl
                            ? 'SOLIDNA NALOŽBA — Pozitiven tok in gradnja lastniškega kapitala (equity), čeprav se polog vrača počasneje.'
                            : 'SOLID DEAL — Positive cash flow and growing equity, though payback takes a little longer.'}
                    </p>
                  </div>
                )}

                {labKind === 'biz' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-xl bg-[#FFFDF8] p-3.5 dark:bg-[#161D1A]">
                        <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                          {sl ? 'Pasivni tok' : 'Passive flow'}
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#14875B] dark:text-[#3DCB8F]">
                          +{formatEUR(bizPassive, lang)}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#FFFDF8] p-3.5 dark:bg-[#161D1A]">
                        <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                          {sl ? 'Vpliv na plačo' : 'Salary cut'}
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#D93D26] dark:text-[#F0644E]">
                          {bizSalaryCut > 0 ? `−${formatEUR(bizSalaryCut, lang)}` : '0 €'}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#FFFDF8] p-3.5 dark:bg-[#161D1A]">
                        <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                          {sl ? 'Skupaj / mes' : 'Net / mo'}
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
                          {bizNetImpact >= 0 ? '+' : ''}
                          {formatEUR(bizNetImpact, lang)}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-[#2C332E] dark:text-[#D9E0DC]">
                      {bizUseManager
                        ? sl
                          ? 'Z NAJETIM VODJO: obdržiš 100 % plače in 60 % dobička podjetja se takoj prišteje tvojemu pasivnemu dohodku. Pri višji plači je vodja skoraj vedno zmagovalna izbira!'
                          : 'WITH MANAGER: keep 100% of your salary while 60% of profits become true passive income. At higher salaries, delegating almost always wins!'
                        : sl
                          ? 'VODIŠ SAM: dobiš celoten dobiček posla, a izgubiš 15 % plače zaradi porabljenega časa. Preveri, ali dodatni tok odtehta izgubo časa!'
                          : 'RUN SOLO: keep 100% of profit, but lose 15% of salary due to time spent. Check whether the extra cash outweighs the pay cut!'}
                    </p>
                  </div>
                )}

                {labKind === 'stock' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-xl bg-[#FFFDF8] p-3.5 dark:bg-[#161D1A]">
                        <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                          {sl ? 'Kapital' : 'Capital'}
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
                          {formatEUR(divCapital, lang)}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#FFFDF8] p-3.5 dark:bg-[#161D1A]">
                        <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                          {sl ? 'Dividenda / mes' : 'Dividend / mo'}
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#14875B] dark:text-[#3DCB8F]">
                          +{formatEUR(divMonthly, lang)}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#FFFDF8] p-3.5 dark:bg-[#161D1A]">
                        <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                          {sl ? 'Letni donos' : 'Annual yield'}
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#C8900A] dark:text-[#F1BA3C]">
                          {divAnnualYield}%
                        </div>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-[#2C332E] dark:text-[#D9E0DC]">
                      {sl
                        ? 'Dividendne delnice (DIVX) so likvidne: kadar je na Gospodarski uri Zlom, je cena delnice nižja — zato za enak znesek dobiš več delnic in višji letni odstotek dividend!'
                        : 'Dividend shares (DIVX) stay liquid: when the Economy Clock hits Crash, lower prices buy more shares per euro and lock in a higher dividend yield!'}
                    </p>
                  </div>
                )}

                {labKind === 'proj' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-xl bg-[#FFFDF8] p-3.5 dark:bg-[#161D1A]">
                        <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                          {sl ? 'Vložek (3×)' : 'Total cost (3×)'}
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
                          {formatEUR(projTotalCost, lang)}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#FFFDF8] p-3.5 dark:bg-[#161D1A]">
                        <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                          {sl ? 'Zagon / mes' : 'Launch / mo'}
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#14875B] dark:text-[#3DCB8F]">
                          +{formatEUR(projFlow, lang)}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#FFFDF8] p-3.5 dark:bg-[#161D1A]">
                        <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                          {sl ? 'Letni ROI' : 'Annual ROI'}
                        </div>
                        <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#C8900A] dark:text-[#F1BA3C]">
                          {projROI}%
                        </div>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-[#2C332E] dark:text-[#D9E0DC]">
                      {sl
                        ? 'V RATESCAPE projekt zahteva 3 zaporedna vplačila, nato kocka odloči zagon (1–2 počasen 0,3×, 3–4 soliden 1×, 5–6 hit 2×). Karma kartica ti lahko zagotovi vrhunski zagon!'
                        : 'In RATESCAPE, a project takes 3 Paydays of funding before rolling for launch (1–2 slow 0.3×, 3–4 solid 1×, 5–6 hit 2×). A Karma card can lock in a hit launch!'}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-[#DDD2BC] pt-3.5 font-mono text-xs text-[#5B625D] dark:border-[#2B3631] dark:text-[#A2ACA6]">
                ROI = ({sl ? 'Mesečni tok' : 'Monthly Flow'} × 12) ÷ {sl ? 'Vloženi kapital' : 'Cash Invested'} × 100
              </div>
            </div>

            {/* Right Controls */}
            <div className="surface-card space-y-4 rounded-2xl p-5">
              {labKind === 're' && (
                <>
                  <label className="block">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{sl ? 'Polog (Down payment)' : 'Down Payment'}</span>
                      <span className="tabular-nums text-[#14875B] dark:text-[#3DCB8F]">{formatEUR(reDown, lang)}</span>
                    </div>
                    <input type="range" min={2000} max={30000} step={500} value={reDown} onChange={(e) => setReDown(Number(e.target.value))} className="mt-2.5 w-full" />
                  </label>
                  <label className="block">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{sl ? 'Mesečna najemnina' : 'Monthly Rent'}</span>
                      <span className="tabular-nums text-[#14875B] dark:text-[#3DCB8F]">{formatEUR(reRent, lang)}</span>
                    </div>
                    <input type="range" min={200} max={1800} step={20} value={reRent} onChange={(e) => setReRent(Number(e.target.value))} className="mt-2.5 w-full" />
                  </label>
                  <label className="block">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{sl ? 'Hipoteka + vzdrževanje / mes' : 'Mortgage + upkeep / mo'}</span>
                      <span className="tabular-nums text-[#D93D26] dark:text-[#F0644E]">{formatEUR(reCosts, lang)}</span>
                    </div>
                    <input type="range" min={100} max={1500} step={10} value={reCosts} onChange={(e) => setReCosts(Number(e.target.value))} className="mt-2.5 w-full" />
                  </label>
                </>
              )}

              {labKind === 'biz' && (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setBizUseManager(true)}
                      className={`rounded-xl border py-2.5 text-xs font-bold transition-colors ${
                        bizUseManager
                          ? 'border-[#14875B] bg-[#14875B]/15 text-[#0D5C3E] dark:border-[#3DCB8F] dark:text-[#9BE8C5]'
                          : 'border-[#DDD2BC] dark:border-[#2B3631]'
                      }`}
                    >
                      {sl ? 'Najemi vodjo (60 %)' : 'Hire manager (60%)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setBizUseManager(false)}
                      className={`rounded-xl border py-2.5 text-xs font-bold transition-colors ${
                        !bizUseManager
                          ? 'border-[#E8700E] bg-[#E8700E]/15 text-[#8F4003] dark:border-[#FF9A3D] dark:text-[#FFD0A3]'
                          : 'border-[#DDD2BC] dark:border-[#2B3631]'
                      }`}
                    >
                      {sl ? 'Vodi sam (−15 % plače)' : 'Run solo (−15% salary)'}
                    </button>
                  </div>
                  <label className="block">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{sl ? 'Cena podjetja' : 'Purchase Price'}</span>
                      <span className="tabular-nums">{formatEUR(bizPrice, lang)}</span>
                    </div>
                    <input type="range" min={1500} max={20000} step={500} value={bizPrice} onChange={(e) => setBizPrice(Number(e.target.value))} className="mt-2.5 w-full" />
                  </label>
                  <label className="block">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{sl ? 'Polni dobiček / mes' : 'Full Profit / mo'}</span>
                      <span className="tabular-nums">{formatEUR(bizProfit, lang)}</span>
                    </div>
                    <input type="range" min={100} max={1200} step={20} value={bizProfit} onChange={(e) => setBizProfit(Number(e.target.value))} className="mt-2.5 w-full" />
                  </label>
                  <label className="block">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{sl ? 'Tvoja plača / mes' : 'Your Salary / mo'}</span>
                      <span className="tabular-nums">{formatEUR(bizSalary, lang)}</span>
                    </div>
                    <input type="range" min={600} max={5000} step={100} value={bizSalary} onChange={(e) => setBizSalary(Number(e.target.value))} className="mt-2.5 w-full" />
                  </label>
                </>
              )}

              {labKind === 'stock' && (
                <>
                  <label className="block">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{sl ? 'Cena delnice DIVX' : 'DIVX Share Price'}</span>
                      <span className="tabular-nums">{formatEUR(divPrice, lang)}</span>
                    </div>
                    <input type="range" min={15} max={90} step={5} value={divPrice} onChange={(e) => setDivPrice(Number(e.target.value))} className="mt-2.5 w-full" />
                  </label>
                  <label className="block">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{sl ? 'Število delnic' : 'Shares'}</span>
                      <span className="tabular-nums">{divShares}</span>
                    </div>
                    <input type="range" min={10} max={400} step={10} value={divShares} onChange={(e) => setDivShares(Number(e.target.value))} className="mt-2.5 w-full" />
                  </label>
                  <label className="block">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{sl ? 'Dividenda / delnico' : 'Dividend / Share'}</span>
                      <span className="tabular-nums">€{divYieldMonthly.toFixed(2)}</span>
                    </div>
                    <input type="range" min={0.1} max={1} step={0.05} value={divYieldMonthly} onChange={(e) => setDivYieldMonthly(Number(e.target.value))} className="mt-2.5 w-full" />
                  </label>
                </>
              )}

              {labKind === 'proj' && (
                <>
                  <label className="block">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{sl ? 'Vložek na Plačilni dan (×3)' : 'Funding / Payday (×3)'}</span>
                      <span className="tabular-nums">{formatEUR(projPaydayCost, lang)}</span>
                    </div>
                    <input type="range" min={400} max={4000} step={100} value={projPaydayCost} onChange={(e) => setProjPaydayCost(Number(e.target.value))} className="mt-2.5 w-full" />
                  </label>
                  <label className="block">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{sl ? 'Osnovni pričakovani tok (1×)' : 'Base Flow (1×)'}</span>
                      <span className="tabular-nums">{formatEUR(projBaseFlow, lang)}</span>
                    </div>
                    <input type="range" min={100} max={800} step={20} value={projBaseFlow} onChange={(e) => setProjBaseFlow(Number(e.target.value))} className="mt-2.5 w-full" />
                  </label>
                  <div>
                    <span className="text-xs font-bold">{sl ? 'Simuliraj met kocke:' : 'Simulate launch roll:'}</span>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'slow', label: sl ? '1–2: 0,3×' : '1–2: 0.3×' },
                          { id: 'solid', label: sl ? '3–4: 1×' : '3–4: 1×' },
                          { id: 'hit', label: sl ? '5–6: 2×' : '5–6: 2×' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setProjRoll(opt.id)}
                          className={`rounded-xl border px-2 py-2.5 text-xs font-bold ${
                            projRoll === opt.id
                              ? 'border-[#14875B] bg-[#14875B]/15 text-[#0D5C3E] dark:border-[#3DCB8F] dark:text-[#9BE8C5]'
                              : 'border-[#DDD2BC] dark:border-[#2B3631]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: COLLECTIBLE 27-CARD KNOWLEDGE ALBUM */}
      {subTab === 'album' && (
        <section className="space-y-6">
          <div className="surface-card rounded-2xl p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
                  {sl ? 'Album 27 kartic znanja' : '27-Card Knowledge Album'}
                </h2>
                <p className="mt-1 text-sm text-[#5B625D] dark:text-[#A2ACA6]">
                  {sl
                    ? 'Isti zbirateljski album kot v igri RATESCAPE. Kartice se samodejno sinhronizirajo v obe smeri.'
                    : 'The exact collectible album from RATESCAPE. Cards sync automatically in both directions.'}
                </p>
              </div>
              <div className="text-right">
                <div className="font-display text-3xl font-bold tabular-nums text-[#14875B] dark:text-[#3DCB8F]">
                  {unlockedCardIds.length} / 27
                </div>
                <div className="text-xs font-bold text-[#5B625D] dark:text-[#A2ACA6]">
                  {Math.round((unlockedCardIds.length / 27) * 100)}% {sl ? 'zbrano' : 'collected'}
                </div>
              </div>
            </div>

            {/* Per-chapter visual progress strip */}
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {chapterProgress.map((cp) => (
                <button
                  key={cp.id}
                  type="button"
                  onClick={() => setAlbumChapter(albumChapter === cp.id ? 'all' : cp.id)}
                  className={`surface-inset rounded-xl p-3 text-left transition-all ${
                    albumChapter === cp.id ? 'ring-2 ring-[#14875B] dark:ring-[#3DCB8F]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#161A17] dark:text-[#F2EFE7]">{ALBUM_CHAPTERS[cp.id].title[lang]}</span>
                    <span className="tabular-nums" style={{ color: CHAPTER_COLORS[cp.id] }}>
                      {cp.owned}/{cp.total}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#DDD2BC] dark:bg-[#2B3631]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${cp.pct}%`, backgroundColor: CHAPTER_COLORS[cp.id] }}
                    />
                  </div>
                </button>
              ))}
            </div>

            {/* Filter controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#DDD2BC] pt-4 dark:border-[#2B3631]">
              <button
                type="button"
                onClick={() => setAlbumChapter('all')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  albumChapter === 'all'
                    ? 'bg-[#161A17] text-white dark:bg-[#F2EFE7] dark:text-[#0E1311]'
                    : 'bg-[#EDE5D4] text-[#4B534E] dark:bg-[#1E2723] dark:text-[#B4BEB8]'
                }`}
              >
                {sl ? 'Prikaži vsa poglavja (27)' : 'Show all chapters (27)'}
              </button>

              <div className="flex gap-1.5">
                {(['all', 'unlocked', 'locked'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setAlbumFilter(f)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                      albumFilter === f
                        ? 'bg-[#14875B] text-white'
                        : 'text-[#5B625D] hover:bg-[#EDE5D4] dark:text-[#A2ACA6] dark:hover:bg-[#1E2723]'
                    }`}
                  >
                    {f === 'all'
                      ? sl
                        ? 'Vse'
                        : 'All'
                      : f === 'unlocked'
                        ? sl
                          ? 'Odklenjene'
                          : 'Unlocked'
                        : sl
                          ? 'Še zaklenjene'
                          : 'Locked'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredCards.map((card, idx) => {
              const unlockMeta = gameProgress.cards[card.id];
              const isUnlocked = Boolean(unlockMeta);
              const chColor = CHAPTER_COLORS[card.chapter];
              return (
                <article
                  key={card.id}
                  className={`surface-card relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                    isUnlocked ? '' : 'opacity-90'
                  }`}
                >
                  {/* Collectible top accent hairline */}
                  <div
                    className="absolute inset-x-0 top-0 h-1"
                    style={{ backgroundColor: isUnlocked ? chColor : '#B8B0A0' }}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider">
                      <span style={{ color: chColor }}>
                        #{String(idx + 1).padStart(2, '0')} · {ALBUM_CHAPTERS[card.chapter].title[lang]}
                      </span>
                      {isUnlocked ? (
                        <span className="inline-flex items-center gap-1 text-[#14875B] dark:text-[#3DCB8F]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {unlockMeta.src === 'academy' || unlockMeta.src === 'study'
                            ? sl
                              ? 'Akademija'
                              : 'Academy'
                            : sl
                              ? 'Igra'
                              : 'Game'}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[#7D857F]">
                          <Lock className="h-3.5 w-3.5" />
                          {sl ? 'Zaklenjeno' : 'Locked'}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
                      {card.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#2C332E] dark:text-[#D9E0DC]">
                      {card.summary[lang]}
                    </p>

                    <div className="mt-3.5 space-y-1.5 border-t border-[#DDD2BC] pt-3 text-xs leading-relaxed text-[#4B534E] dark:border-[#2B3631] dark:text-[#B4BEB8]">
                      <p>
                        <strong className="text-[#E8700E] dark:text-[#FF9A3D]">
                          {sl ? 'V igri: ' : 'In game: '}
                        </strong>
                        {card.inGame[lang]}
                      </p>
                      <p>
                        <strong className="text-[#14875B] dark:text-[#3DCB8F]">
                          {sl ? 'V življenju: ' : 'In life: '}
                        </strong>
                        {card.inLife[lang]}
                      </p>
                    </div>
                  </div>

                  {!isUnlocked && (
                    <button
                      type="button"
                      onClick={() => onStudyCard(card.id)}
                      className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#14875B] px-3 py-2 text-xs font-bold text-[#14875B] transition-colors hover:bg-[#14875B] hover:text-white dark:border-[#3DCB8F] dark:text-[#3DCB8F] dark:hover:bg-[#3DCB8F] dark:hover:text-[#0B1913]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {sl ? 'Preučeno — odkleni (+15 XP)' : 'Mark studied — unlock (+15 XP)'}
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 4: FOR TEACHERS */}
      {subTab === 'teachers' && (
        <section className="surface-card space-y-6 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2B63C9] dark:text-[#5C96FF]">
                <GraduationCap className="h-4 w-4" />
                {sl ? 'Šolski paket · 10+ let · 45-minutna ura' : 'Classroom Blueprint · Ages 10+ · 45-Min Lesson'}
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
                {sl
                  ? 'Kako uporabiti Ratescape Academy + RATESCAPE v razredu'
                  : 'Running Ratescape Academy + RATESCAPE in Class'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenGame}
              className="inline-flex items-center gap-2 self-start rounded-xl bg-[#E8700E] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#E8700E]/20 hover:bg-[#CC5F07]"
            >
              <Gamepad2 className="h-4 w-4" />
              {sl ? 'Odpri igro za projektor' : 'Open Game for Projector'}
            </button>
          </div>

          {/* 45-minute visual timeline bar */}
          <div className="flex h-3 w-full overflow-hidden rounded-full">
            <div className="w-[22%] bg-[#2B63C9]" title="10 min" />
            <div className="w-[56%] bg-[#E8700E]" title="25 min" />
            <div className="w-[22%] bg-[#14875B]" title="10 min" />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                step: '0–10 min',
                color: 'text-[#2B63C9] dark:text-[#5C96FF]',
                title: sl ? '1. Uvod v pojem (Akademija)' : '1. Concept Spark (Academy)',
                body: sl
                  ? 'Na projektorju odprite 1 modul iz Finančne šole (npr. Razvade ali Gospodarska ura) in skupaj preizkusite 1 primer v Laboratoriju priložnosti.'
                  : 'Project 1 Money School module (e.g., Pleasedads or Economy Clock) and test 1 live scenario together in the Deal ROI Lab.',
              },
              {
                step: '10–35 min',
                color: 'text-[#E8700E] dark:text-[#FF9A3D]',
                title: sl ? '2. Kratka igra RATESCAPE (~25 min)' : '2. RATESCAPE Short Game (~25 min)',
                body: sl
                  ? 'Izberite »Kratka igra« (Short) in raven Začetnik ali Standard. Vnesite skupno Kodo scenarija za enake kocke po vsem razredu — ali vklopite Projektor + Glasovanje!'
                  : 'Pick Short Game and Beginner or Standard level. Share a Scenario Code for identical dice across teams — or run Projector Mode with Class Vote!',
              },
              {
                step: '35–45 min',
                color: 'text-[#14875B] dark:text-[#3DCB8F]',
                title: sl ? '3. Refleksija in Album znanja' : '3. Debrief & Knowledge Album',
                body: sl
                  ? 'Primerjajte odločitve skupin: kdo je ohranil nizke stroške, kdo je v Opozorilu zbral gotovino in katere nove kartice znanja so se odklenile.'
                  : 'Compare team decisions: who kept expenses lean, who saved cash during Warning, and which Knowledge Cards unlocked.',
              },
            ].map((block) => (
              <div key={block.step} className="surface-inset rounded-xl p-5">
                <div className={`font-display text-sm font-bold ${block.color}`}>{block.step}</div>
                <h3 className="mt-1 font-display text-base font-bold text-[#161A17] dark:text-[#F2EFE7]">
                  {block.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
                  {block.body}
                </p>
              </div>
            ))}
          </div>

          <div className="surface-inset rounded-xl p-5">
            <h3 className="font-display text-base font-bold text-[#161A17] dark:text-[#F2EFE7]">
              {sl ? '5 najboljših vprašanj za zaključno razpravo' : '5 High-Impact Debrief Questions'}
            </h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[#2C332E] dark:text-[#D9E0DC]">
              <li>
                {sl
                  ? 'Katera ena odločitev na začetku igre je najbolj pomagala (ali škodila) vašemu denarnemu toku?'
                  : 'Which single early-game decision helped (or hurt) your monthly cash flow the most?'}
              </li>
              <li>
                {sl
                  ? 'Ali ste kupili kakšno razvado (Pleasedad) in kako je spremenila vaš prag bega?'
                  : 'Did you buy any Pleasedad, and how did it shift your Rat Race escape target?'}
              </li>
              <li>
                {sl
                  ? 'Kako ste se odzvali, ko je Gospodarska ura pokazala Opozorilo pred Zlomom?'
                  : 'How did your team react when the Economy Clock switched to Warning before Crash?'}
              </li>
              <li>
                {sl
                  ? 'Pri podjetju: zakaj ste se odločili voditi sami ali najeti vodjo (60 % pasivno)?'
                  : 'On business deals: why did you choose to run solo vs. hire a manager (60% passive)?'}
              </li>
              <li>
                {sl
                  ? 'Katero eno navado iz današnje igre lahko že ta teden prenesete v svoj resnični proračun?'
                  : 'What one habit from today’s round can you apply to your real personal budget this week?'}
              </li>
            </ol>
          </div>
        </section>
      )}
    </div>
  );
};
