import { Zn } from './Zn';
import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Coins,
  Copy,
  FileSpreadsheet,
  Lock,
  Palette,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { UI_TEXT, formatEUR } from '../data/i18n';
import type { Lang, RatescapeGameProgress } from '../data/knowledgeAlbum';
import {
  ACHIEVEMENTS,
  STORE_ITEMS,
  type AcademyState,
  type StoreItem,
} from '../data/store';

interface StoreViewProps {
  state: AcademyState;
  gameProgress: RatescapeGameProgress;
  metrics: {
    spending: number;
    netFlow: number;
  };
  onBuyItem: (item: StoreItem) => void;
  onActivateTheme: (theme: 'race' | 'gold') => void;
  onActivateBadge: (badge: string) => void;
  onOpenTemplate: (item: StoreItem) => void;
  onOpenRxShop?: () => void;
}

export const StoreView: React.FC<StoreViewProps> = ({
  state,
  gameProgress,
  metrics,
  onBuyItem,
  onActivateTheme,
  onActivateBadge,
  onOpenTemplate,
  onOpenRxShop,
}) => {
  const lang: Lang = state.lang;
  const sl = lang === 'sl';

  // Compound Interest & Freedom Date Simulator state
  const [initialCap, setInitialCap] = useState(2500);
  const [monthlyInvest, setMonthlyInvest] = useState(
    Math.max(50, Math.min(2000, Math.round(Math.max(200, metrics.netFlow) / 10) * 10))
  );
  const [annualReturn, setAnnualReturn] = useState(7);
  const [years, setYears] = useState(20);
  const [monthlyExpenses, setMonthlyExpenses] = useState(
    Math.max(400, Math.round(metrics.spending / 50) * 50)
  );

  // Compute yearly compounding curve & Freedom milestones
  const simData = useMemo(() => {
    const r = annualReturn / 100 / 12;
    const points: { year: number; total: number; contributed: number; passiveMo: number }[] = [];
    let balance = initialCap;
    let contributed = initialCap;

    const escapeTarget = monthlyExpenses * 12 * 25;
    let escapeYear: number | null = balance >= escapeTarget ? 0 : null;

    points.push({
      year: 0,
      total: Math.round(balance),
      contributed: Math.round(contributed),
      passiveMo: Math.round((balance * 0.04) / 12),
    });

    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        balance = balance * (1 + r) + monthlyInvest;
        contributed += monthlyInvest;
      }
      if (escapeYear === null && balance >= escapeTarget) {
        escapeYear = y;
      }
      points.push({
        year: y,
        total: Math.round(balance),
        contributed: Math.round(contributed),
        passiveMo: Math.round((balance * 0.04) / 12),
      });
    }

    const final = points[points.length - 1];
    const interestEarned = Math.max(0, final.total - final.contributed);
    const maxVal = Math.max(final.total, escapeTarget * 0.4, 10000);

    return {
      points,
      final,
      interestEarned,
      escapeTarget,
      escapeYear,
      maxVal,
    };
  }, [initialCap, monthlyInvest, annualReturn, years, monthlyExpenses]);

  // SVG chart coordinates (viewBox 560 x 225)
  const chartW = 560;
  const chartH = 225;
  const padL = 56;
  const padR = 16;
  const padT = 20;
  const padB = 28;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;

  const toX = (yr: number) => padL + (yr / Math.max(1, years)) * innerW;
  const toY = (val: number) => padT + innerH - (Math.min(val, simData.maxVal) / simData.maxVal) * innerH;

  const totalLinePath = simData.points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.year).toFixed(1)} ${toY(p.total).toFixed(1)}`)
    .join(' ');
  const contribLinePath = simData.points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.year).toFixed(1)} ${toY(p.contributed).toFixed(1)}`)
    .join(' ');
  const areaPath = `${totalLinePath} L ${toX(years).toFixed(1)} ${(padT + innerH).toFixed(1)} L ${padL} ${(padT + innerH).toFixed(1)} Z`;

  const showEscapeLine = simData.escapeTarget <= simData.maxVal;
  const escapeLineY = toY(simData.escapeTarget);
  const yTicks = [0, 0.5, 1];

  const unlockedCardsCount = Object.keys(gameProgress.cards).length;
  const earnedAchCount = ACHIEVEMENTS.filter((a) =>
    a.check(state, unlockedCardsCount, gameProgress.games.escaped)
  ).length;

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C8900A] dark:text-[#F1BA3C]">
            {sl ? 'Orodja rasti & Nagrade' : 'Growth Lab & Rewards'}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#161A17] sm:text-4xl dark:text-[#F2EFE7]">
            {UI_TEXT.store.title[lang]}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#5B625D] dark:text-[#A2ACA6]">
            {UI_TEXT.store.subtitle[lang]}
          </p>
        </div>

        <div className="surface-card inline-flex items-center gap-2 self-start rounded-xl px-4 py-2.5 text-sm font-bold tabular-nums text-[#8F6504] dark:text-[#F1BA3C]">
          <Coins className="h-4 w-4 text-[#C8900A] dark:text-[#F1BA3C]" />
          {state.coins} CashCoins
        </div>
      </div>

      {/* SECTION 1: TWO-ZONE COMPOUND INTEREST & FREEDOM SIMULATOR */}
      <section className="surface-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#14875B] dark:text-[#3DCB8F]">
              <TrendingUp className="h-4 w-4" />
              {sl ? 'Interaktivni simulator obrestno-obrestnega računa' : 'Interactive Compound & Freedom Simulator'}
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
              {sl ? 'Kdaj tvoji prihranki pokrijejo stroške?' : 'When will your assets cover living costs?'}
            </h2>
          </div>
          <span className="text-xs font-semibold text-[#5B625D] dark:text-[#A2ACA6]">
            {sl ? 'Pravilo 4 % · Indeksni ETF ~7 %' : '4% Safe Withdrawal · Index ETF ~7%'}
          </span>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.85fr]">
          {/* Left Stage: Growth Curve + Milestone Summary */}
          <div className="surface-inset flex flex-col justify-between rounded-2xl p-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl bg-[#FFFDF8] p-3 dark:bg-[#161D1A]">
                <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                  {sl ? `Po ${years} letih` : `In ${years} yrs`}
                </div>
                <div className="mt-0.5 font-display text-xl font-bold tabular-nums text-[#14875B] dark:text-[#3DCB8F]">
                  {formatEUR(simData.final.total, lang)}
                </div>
              </div>
              <div className="rounded-xl bg-[#FFFDF8] p-3 dark:bg-[#161D1A]">
                <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                  {sl ? 'Vložki' : 'Principal'}
                </div>
                <div className="mt-0.5 font-display text-xl font-bold tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
                  {formatEUR(simData.final.contributed, lang)}
                </div>
              </div>
              <div className="rounded-xl bg-[#FFFDF8] p-3 dark:bg-[#161D1A]">
                <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                  {sl ? 'Obresti' : 'Gains'}
                </div>
                <div className="mt-0.5 font-display text-xl font-bold tabular-nums text-[#C8900A] dark:text-[#F1BA3C]">
                  +{formatEUR(simData.interestEarned, lang)}
                </div>
              </div>
              <div className="rounded-xl bg-[#FFFDF8] p-3 dark:bg-[#161D1A]">
                <div className="text-[11px] font-bold uppercase text-[#5B625D] dark:text-[#A2ACA6]">
                  {sl ? 'Pasivni / mes' : 'Passive / mo'}
                </div>
                <div className="mt-0.5 font-display text-xl font-bold tabular-nums text-[#2B63C9] dark:text-[#5C96FF]">
                  {formatEUR(simData.final.passiveMo, lang)}
                </div>
              </div>
            </div>

            {/* Live SVG Compounding Curve with Y-axis Gridlines */}
            <div className="mt-5">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="h-56 w-full overflow-visible"
                role="img"
                aria-label={sl ? 'Graf rasti premoženja' : 'Portfolio growth curve'}
              >
                <defs>
                  <linearGradient id="compoundAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#14875B" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#14875B" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Horizontal Gridlines & Currency Labels */}
                {yTicks.map((ratio) => {
                  const val = Math.round(simData.maxVal * ratio);
                  const y = padT + innerH - ratio * innerH;
                  return (
                    <g key={ratio}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={chartW - padR}
                        y2={y}
                        stroke="currentColor"
                        className="text-[#DDD2BC] dark:text-[#2B3631]"
                        strokeWidth={ratio === 0 ? '1.5' : '1'}
                        strokeDasharray={ratio === 0 ? undefined : '3 4'}
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        fontSize="10"
                        fontWeight="600"
                        fill="currentColor"
                        className="text-[#5B625D] dark:text-[#A2ACA6]"
                      >
                        {val >= 1000 ? `${Math.round(val / 1000)}k` : `${val}`}€
                      </text>
                    </g>
                  );
                })}

                {/* Escape Target Line */}
                {showEscapeLine && (
                  <g>
                    <line
                      x1={padL}
                      y1={escapeLineY}
                      x2={chartW - padR}
                      y2={escapeLineY}
                      stroke="#E8700E"
                      strokeWidth="1.8"
                      strokeDasharray="5 4"
                    />
                    <text
                      x={padL + 6}
                      y={Math.max(14, escapeLineY - 6)}
                      fontSize="11"
                      fontWeight="700"
                      fill="#E8700E"
                    >
                      {sl
                        ? `Prag bega (25×): ${formatEUR(simData.escapeTarget, lang)}`
                        : `Escape target (25×): ${formatEUR(simData.escapeTarget, lang)}`}
                    </text>
                  </g>
                )}

                <path d={areaPath} fill="url(#compoundAreaGrad)" />
                <path
                  d={contribLinePath}
                  fill="none"
                  stroke="#5B625D"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <path
                  d={totalLinePath}
                  fill="none"
                  stroke="#14875B"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Milestone crossover dot on exact Escape Year */}
                {simData.escapeYear !== null && simData.escapeYear <= years && (
                  <g>
                    <circle
                      cx={toX(simData.escapeYear)}
                      cy={toY(simData.points[simData.escapeYear].total)}
                      r="9"
                      fill="#E8700E"
                      fillOpacity="0.22"
                    />
                    <circle
                      cx={toX(simData.escapeYear)}
                      cy={toY(simData.points[simData.escapeYear].total)}
                      r="5"
                      fill="#E8700E"
                      stroke="#FFFDF8"
                      strokeWidth="2"
                    />
                  </g>
                )}

                {/* Final point marker */}
                <circle
                  cx={toX(years)}
                  cy={toY(simData.final.total)}
                  r="5.5"
                  fill="#14875B"
                  stroke="#FFFDF8"
                  strokeWidth="2"
                />

                {/* X-axis labels */}
                <text x={padL} y={chartH - 4} fontSize="11" fontWeight="600" fill="currentColor" className="text-[#5B625D] dark:text-[#A2ACA6]">
                  {sl ? 'Danes' : 'Today'}
                </text>
                <text
                  x={padL + innerW / 2}
                  y={chartH - 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="currentColor"
                  className="text-[#5B625D] dark:text-[#A2ACA6]"
                >
                  {Math.round(years / 2)} {sl ? 'let' : 'yrs'}
                </text>
                <text
                  x={chartW - padR}
                  y={chartH - 4}
                  textAnchor="end"
                  fontSize="11"
                  fontWeight="600"
                  fill="currentColor"
                  className="text-[#5B625D] dark:text-[#A2ACA6]"
                >
                  {years} {sl ? 'let' : 'yrs'}
                </text>
              </svg>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDD2BC] pt-3 text-xs dark:border-[#2B3631]">
                <span className="font-bold text-[#161A17] dark:text-[#F2EFE7]">
                  {simData.escapeYear !== null
                    ? sl
                      ? `Datum bega (4 % pravilo): čez ${simData.escapeYear} let!`
                      : `Escape milestone (4% rule): in ${simData.escapeYear} years!`
                    : sl
                      ? `Za 100 % pokritje (${formatEUR(simData.escapeTarget, lang)}) povišaj mesečni vložek ali čas.`
                      : `To reach 100% escape (${formatEUR(simData.escapeTarget, lang)}), increase monthly investing or horizon.`}
                </span>
                <span className="text-[#5B625D] dark:text-[#A2ACA6]">
                  {sl ? 'Črtkano = vložki · Polno = obrestno-obrestna rast' : 'Dashed = principal · Solid = compounded value'}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Labeled Controls */}
          <div className="surface-card space-y-4 rounded-2xl p-5">
            <label className="block">
              <div className="flex justify-between text-xs font-bold">
                <span>{sl ? 'Začetni kapital' : 'Starting Capital'}</span>
                <span className="tabular-nums text-[#14875B] dark:text-[#3DCB8F]">{formatEUR(initialCap, lang)}</span>
              </div>
              <input type="range" min={0} max={50000} step={500} value={initialCap} onChange={(e) => setInitialCap(Number(e.target.value))} className="mt-2.5 w-full" />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-bold">
                <span>{sl ? 'Mesečno vlaganje' : 'Monthly Investment'}</span>
                <span className="tabular-nums text-[#14875B] dark:text-[#3DCB8F]">{formatEUR(monthlyInvest, lang)}/{sl ? 'mes' : 'mo'}</span>
              </div>
              <input type="range" min={50} max={2000} step={25} value={monthlyInvest} onChange={(e) => setMonthlyInvest(Number(e.target.value))} className="mt-2.5 w-full" />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-bold">
                <span>{sl ? 'Pričakovani letni donos' : 'Expected Annual Return'}</span>
                <span className="tabular-nums text-[#2B63C9] dark:text-[#5C96FF]">{annualReturn}% / {sl ? 'leto' : 'yr'}</span>
              </div>
              <input type="range" min={2} max={12} step={0.5} value={annualReturn} onChange={(e) => setAnnualReturn(Number(e.target.value))} className="mt-2.5 w-full" />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-bold">
                <span>{sl ? 'Časovno obdobje' : 'Time Horizon'}</span>
                <span className="tabular-nums text-[#161A17] dark:text-[#F2EFE7]">{years} {sl ? 'let' : 'years'}</span>
              </div>
              <input type="range" min={5} max={40} step={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="mt-2.5 w-full" />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-bold">
                <span>{sl ? 'Ciljni mesečni stroški' : 'Target Monthly Expenses'}</span>
                <span className="tabular-nums text-[#E8700E] dark:text-[#FF9A3D]">{formatEUR(monthlyExpenses, lang)}/{sl ? 'mes' : 'mo'}</span>
              </div>
              <input type="range" min={400} max={3500} step={50} value={monthlyExpenses} onChange={(e) => setMonthlyExpenses(Number(e.target.value))} className="mt-2.5 w-full" />
            </label>
          </div>
        </div>
      </section>

      {/* SECTION 2: CASHCOIN STORE */}
      <section>
        <h2 className="font-display text-2xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
          {sl ? 'CashCoin trgovina — Orodja & Prilagoditve' : 'CashCoin Store — Tools & Unlocks'}
        </h2>
        <p className="mt-1 text-sm text-[#5B625D] dark:text-[#A2ACA6]">
          {sl
            ? 'Zasluži CashCoine z moduli in dnevnimi izzivi ter odkleni praktične predloge, zlato temo in značke.'
            : 'Earn CashCoins from modules and daily challenges to unlock templates, board themes, and badges.'}
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {STORE_ITEMS.map((item) => {
            const unlocked = state.unlockedItems.includes(item.id) || item.cost === 0;
            const canAfford = state.coins >= item.cost;
            const Icon =
              item.kind === 'template' ? FileSpreadsheet : item.kind === 'theme' ? Palette : Sparkles;

            const isActiveTheme = item.kind === 'theme' && state.boardTheme === item.themeKey;
            const isActiveBadge = item.kind === 'badge' && state.activeBadge === item.badgeIcon;

            return (
              <div
                key={item.id}
                className="surface-card flex flex-col justify-between rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5 text-[#5B625D] dark:text-[#A2ACA6]">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C8900A]/12 text-[#C8900A] dark:bg-[#F1BA3C]/15 dark:text-[#F1BA3C]">
                        <Icon className="h-4 w-4" />
                      </span>
                      {item.kind === 'template'
                        ? sl
                          ? 'Predloga'
                          : 'Template'
                        : item.kind === 'theme'
                          ? sl
                            ? 'Tema plošče'
                            : 'Board Theme'
                          : sl
                            ? 'Značka'
                            : 'Profile Badge'}
                    </span>
                    <span className="tabular-nums text-[#C8900A] dark:text-[#F1BA3C]">
                      {unlocked ? (sl ? 'Odklenjeno' : 'Unlocked') : `${item.cost} CC`}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
                    {item.desc[lang]}
                  </p>
                </div>

                <div className="mt-5">
                  {!unlocked ? (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onBuyItem(item)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#C8900A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A87807] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <Lock className="h-4 w-4" />
                      {canAfford
                        ? sl
                          ? `Odkleni za ${item.cost} CC`
                          : `Unlock for ${item.cost} CC`
                        : sl
                          ? `Potrebuješ ${item.cost} CC`
                          : `Need ${item.cost} CC`}
                    </button>
                  ) : item.kind === 'template' ? (
                    <button
                      type="button"
                      onClick={() => onOpenTemplate(item)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#14875B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#14875B]/20 hover:bg-[#0F6E49] dark:bg-[#2AA876] dark:text-[#0B1913]"
                    >
                      <Copy className="h-4 w-4" />
                      {sl ? 'Odpri in kopiraj predlogo' : 'Open & Copy Template'}
                    </button>
                  ) : item.kind === 'theme' ? (
                    <button
                      type="button"
                      onClick={() => onActivateTheme(isActiveTheme ? 'race' : 'gold')}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#14875B] px-4 py-2.5 text-sm font-semibold text-[#14875B] hover:bg-[#14875B]/10 dark:border-[#3DCB8F] dark:text-[#3DCB8F]"
                    >
                      {isActiveTheme
                        ? sl
                          ? 'Aktivna (Preklopi na osnovno)'
                          : 'Active (Switch to default)'
                        : sl
                          ? 'Vklopi zlato temo'
                          : 'Activate Gold Theme'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onActivateBadge(isActiveBadge ? 'starter' : item.badgeIcon || 'investor')}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#14875B] px-4 py-2.5 text-sm font-semibold text-[#14875B] hover:bg-[#14875B]/10 dark:border-[#3DCB8F] dark:text-[#3DCB8F]"
                    >
                      {isActiveBadge
                        ? sl
                          ? 'Opremljena značka'
                          : 'Equipped Badge'
                        : sl
                          ? 'Opremi značko'
                          : 'Equip Badge'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2b: SHARED RAXDEV SHOP (mRX · RX · 💎) — looks only */}
      {onOpenRxShop && (
        <section className="surface-card flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
              {sl ? 'RX trgovina' : 'RX shop'}
            </h2>
            <p className="mt-1 max-w-xl text-sm text-[#5B625D] dark:text-[#A2ACA6]">
              <Zn t={sl
                ? 'Z učenjem zbiraš tudi mRX, ki veljajo v vseh RAXDEV igrah kot RX in 💎. Tu so očala za miško, smaragdna tema in rešitev niza.'
                : 'Learning also earns mRX, which become RX and 💎 for every RAXDEV game. Here: sunglasses for your mouse, the emerald theme and a streak saver.'} />
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenRxShop}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#14875B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F6E49] dark:bg-[#2AA876] dark:text-[#0B1913]"
          >
            <Zn t="💎" />
            {sl ? 'Odpri RX trgovino' : 'Open RX shop'}
          </button>
        </section>
      )}

      {/* SECTION 3: REAL ACHIEVEMENTS */}
      <section className="surface-card rounded-2xl p-6 sm:p-8">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-[#C8900A] dark:text-[#F1BA3C]" />
            <h2 className="font-display text-xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
              {sl ? 'Dosežki akademije in igre' : 'Academy & Game Achievements'}
            </h2>
          </div>
          <span className="text-xs font-bold tabular-nums text-[#14875B] dark:text-[#3DCB8F]">
            {earnedAchCount} / {ACHIEVEMENTS.length}
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((ach) => {
            const earned = ach.check(state, unlockedCardsCount, gameProgress.games.escaped);
            return (
              <div
                key={ach.id}
                className={`flex items-start gap-3 rounded-xl border p-4 transition-colors ${
                  earned
                    ? 'border-[#14875B]/45 bg-[#14875B]/8 dark:border-[#3DCB8F]/40 dark:bg-[#3DCB8F]/10'
                    : 'surface-inset opacity-75'
                }`}
              >
                {earned ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#14875B] dark:text-[#3DCB8F]" />
                ) : (
                  <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#7D857F]" />
                )}
                <div>
                  <div className="font-display text-sm font-bold text-[#161A17] dark:text-[#F2EFE7]">
                    {ach.title[lang]}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5B625D] dark:text-[#A2ACA6]">
                    {ach.desc[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
