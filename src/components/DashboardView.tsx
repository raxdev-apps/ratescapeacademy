import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  Edit3,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { UI_TEXT, formatEUR } from '../data/i18n';
import type { Lang } from '../data/knowledgeAlbum';
import {
  TX_CATEGORIES,
  TX_TAG_LABELS,
  getTodayKey,
  type AcademyState,
  type SpendingLimit,
  type Transaction,
  type TxTag,
  type TxType,
} from '../data/store';
import { CashflowFlowDiagram, DualRingGauge } from './BrandVisuals';

interface DashboardViewProps {
  state: AcademyState;
  metrics: {
    txs: Transaction[];
    currentMonthTxs: Transaction[];
    income: number;
    spending: number;
    passive: number;
    active: number;
    netFlow: number;
    escapePct: number;
    freedomScore: number;
    fromBaseline: boolean;
  };
  onToggleDemo: () => void;
  onAddOrUpdateTx: (tx: Transaction, isEdit: boolean) => void;
  onDeleteTx: (tx: Transaction) => void;
  onUpdateLimit: (category: string, newLimit: number) => void;
  onCompleteDailyChallenge: (challengeKey: string) => void;
}

const DAILY_CHALLENGES: Record<Lang, string[]> = {
  sl: [
    'Preglej eno naročnino ali stalni strošek in preveri, ali ga res potrebuješ ta mesec.',
    'Zapiši vse današnje izdatke in označi, kateri je bil potreba in kateri razvada (Pleasedad).',
    'Izračunaj, za koliko odstotkov se ti zviša prag bega, če znižaš mesečne stroške za 50 €.',
    'Preveri stanje svojega rezervnega sklada — koliko mesecev osnovnih stroškov pokrije?',
    'Odpri 1 kartico v Albumu znanja in premisli, kako jo uporabiš v naslednji igri RATESCAPE.',
  ],
  en: [
    'Audit one subscription or recurring bill and check if it genuinely earns its cost this month.',
    'Log today’s spending and label each item honestly as Need, Want, or Pleasedad.',
    'Check how much closer your Escape Meter moves if you trim recurring costs by €50/month.',
    'Review your emergency reserve — how many months of essential living expenses does it cover?',
    'Study 1 card in the Knowledge Album and plan how to apply it in your next RATESCAPE game.',
  ],
};

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  metrics,
  onToggleDemo,
  onAddOrUpdateTx,
  onDeleteTx,
  onUpdateLimit,
  onCompleteDailyChallenge,
}) => {
  const lang: Lang = state.lang;
  const sl = lang === 'sl';

  // Form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [txType, setTxType] = useState<TxType>('expense');
  const [txTitle, setTxTitle] = useState('');
  const [txAmount, setTxAmount] = useState('');
  const [txDate, setTxDate] = useState(getTodayKey());
  const [txCategory, setTxCategory] = useState('food');
  const [txTag, setTxTag] = useState<TxTag>('need');
  const [txRecurring, setTxRecurring] = useState(false);

  // Filter & interactive chart state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | TxType>('all');
  const [activeMonthIdx, setActiveMonthIdx] = useState<number>(5);

  // Limit edit state
  const [editingLimitCat, setEditingLimitCat] = useState<string | null>(null);
  const [limitDraft, setLimitDraft] = useState('');

  const todayKey = getTodayKey();
  const daySeed = Number(todayKey.replace(/-/g, '')) % DAILY_CHALLENGES[lang].length;
  const todayChallengeText = DAILY_CHALLENGES[lang][daySeed];
  const challengeDone = state.completedChallenges.includes(todayKey);

  const handleTypeSwitch = (nextType: TxType) => {
    setTxType(nextType);
    setTxCategory(TX_CATEGORIES[nextType][0].id);
    setTxTag(nextType === 'income' ? 'active' : 'need');
  };

  const applyQuickPreset = (preset: 'dividend' | 'salary' | 'pleasedad') => {
    if (preset === 'dividend') {
      setTxType('income');
      setTxTitle(sl ? 'Dividende / ETF izplačilo' : 'Dividend / ETF payout');
      setTxAmount('65');
      setTxCategory('dividends');
      setTxTag('passive');
      setTxRecurring(true);
    } else if (preset === 'salary') {
      setTxType('income');
      setTxTitle(sl ? 'Mesečna plača' : 'Monthly paycheck');
      setTxAmount('1400');
      setTxCategory('salary');
      setTxTag('active');
      setTxRecurring(true);
    } else {
      setTxType('expense');
      setTxTitle(sl ? 'Kava in zabava (razvada)' : 'Coffee & outings (pleasedad)');
      setTxAmount('35');
      setTxCategory('pleasedad');
      setTxTag('want');
      setTxRecurring(false);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTxTitle('');
    setTxAmount('');
    setTxDate(getTodayKey());
    setTxType('expense');
    setTxCategory('food');
    setTxTag('need');
    setTxRecurring(false);
  };

  const handleEditClick = (tx: Transaction) => {
    setEditingId(tx.id);
    setTxType(tx.type);
    setTxTitle(tx.title);
    setTxAmount(String(tx.amount));
    setTxDate(tx.date);
    setTxCategory(tx.category);
    setTxTag(tx.tag);
    setTxRecurring(Boolean(tx.recurring));
    document.getElementById('tx-form-card')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitTx = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(txAmount);
    if (!txTitle.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) return;

    const payload: Transaction = {
      id: editingId || `tx-${Date.now()}`,
      date: txDate || getTodayKey(),
      title: txTitle.trim(),
      amount: Math.round(numericAmount * 100) / 100,
      type: txType,
      category: txCategory,
      tag: txTag,
      recurring: txRecurring,
    };

    onAddOrUpdateTx(payload, Boolean(editingId));
    resetForm();
  };

  // 6-Month Cash Flow aggregation
  const sixMonthSeries = useMemo(() => {
    const now = new Date();
    const months: { ym: string; label: string; income: number; expense: number; passive: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleDateString(sl ? 'sl-SI' : 'en-US', { month: 'short' });
      let inc = 0;
      let exp = 0;
      let pas = 0;
      for (const t of metrics.txs) {
        if (!t.date.startsWith(ym)) continue;
        if (t.type === 'income') {
          inc += t.amount;
          if (t.tag === 'passive') pas += t.amount;
        } else {
          exp += t.amount;
        }
      }
      months.push({ ym, label, income: inc, expense: exp, passive: pas });
    }
    return months;
  }, [metrics.txs, sl]);

  const maxChartVal = Math.max(
    100,
    ...sixMonthSeries.flatMap((m) => [m.income, m.expense])
  );
  const focusedMonth = sixMonthSeries[activeMonthIdx] || sixMonthSeries[sixMonthSeries.length - 1];

  // Allocation breakdown for current month
  const expenseSplit = useMemo(() => {
    let need = 0;
    let want = 0;
    let liability = 0;
    for (const t of metrics.currentMonthTxs) {
      if (t.type !== 'expense') continue;
      if (t.tag === 'liability') liability += t.amount;
      else if (t.tag === 'want') want += t.amount;
      else need += t.amount;
    }
    const total = Math.max(1, need + want + liability);
    return {
      need,
      want,
      liability,
      needPct: Math.round((need / total) * 100),
      wantPct: Math.round((want / total) * 100),
      liabilityPct: Math.round((liability / total) * 100),
    };
  }, [metrics.currentMonthTxs]);

  // Spending limits calculation
  const limitRows = useMemo(() => {
    return state.limits.map((lim: SpendingLimit) => {
      const spent = metrics.currentMonthTxs
        .filter((t) => t.type === 'expense' && t.category === lim.category)
        .reduce((acc, t) => acc + t.amount, 0);
      const pct = lim.limit > 0 ? Math.round((spent / lim.limit) * 100) : 0;
      const catMeta = TX_CATEGORIES.expense.find((c) => c.id === lim.category);
      return {
        ...lim,
        label: catMeta ? catMeta.label[lang] : lim.category,
        spent,
        pct,
        status: pct >= 100 ? 'over' : pct >= 80 ? 'warn' : 'ok',
      };
    });
  }, [state.limits, metrics.currentMonthTxs, lang]);

  // Recurring bills
  const recurringTxs = useMemo(() => {
    const seen = new Map<string, Transaction>();
    for (const t of metrics.txs) {
      if (t.recurring && t.type === 'expense') {
        seen.set(t.title, t);
      }
    }
    return Array.from(seen.values());
  }, [metrics.txs]);

  // Filtered transactions
  const visibleTxs = useMemo(() => {
    return [...metrics.txs]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((t) => {
        if (filterType !== 'all' && t.type !== filterType) return false;
        if (searchTerm.trim() && !t.title.toLowerCase().includes(searchTerm.toLowerCase())) {
          return false;
        }
        return true;
      })
      .slice(0, 20);
  }, [metrics.txs, filterType, searchTerm]);

  // Smart insights
  const insights = useMemo(() => {
    const list: { kind: 'good' | 'warn'; text: string }[] = [];
    if (metrics.escapePct >= 100) {
      list.push({
        kind: 'good',
        text: sl
          ? 'Tvoj pasivni dohodek pokriva 100 % mesečnih stroškov! V igri RATESCAPE bi po 2 takih Plačilnih dnevih vstopil v Krog svobode.'
          : 'Your passive income covers 100% of monthly expenses! In RATESCAPE, 2 Paydays like this enter the Freedom Ring.',
      });
    } else {
      const gap = Math.max(0, metrics.spending - metrics.passive);
      list.push({
        kind: 'warn',
        text: sl
          ? `Do praga bega ti manjka še ${formatEUR(gap, lang)} pasivnega dohodka na mesec. Vsak evro nižjih razvad skrajša to pot.`
          : `You are ${formatEUR(gap, lang)}/mo in passive income away from 100% escape. Trimming recurring wants accelerates this.`,
      });
    }

    if (metrics.netFlow > 0) {
      const savingsRate = metrics.income > 0 ? Math.round((metrics.netFlow / metrics.income) * 100) : 0;
      list.push({
        kind: savingsRate >= 20 ? 'good' : 'warn',
        text: sl
          ? `Tvoj mesečni presežek znaša ${formatEUR(metrics.netFlow, lang)} (${savingsRate} % dohodka). Cilj pravila 50/30/20 je vsaj 20 % za rezervo in sredstva.`
          : `Your monthly surplus is ${formatEUR(metrics.netFlow, lang)} (${savingsRate}% of income). Aim for at least 20% toward reserves & assets.`,
      });
    } else {
      list.push({
        kind: 'warn',
        text: sl
          ? 'Pozor: tvoj čisti denarni tok je negativen! Zmanjšaj razvade ali dodaj vir prihodka, da se izogneš dragemu dolgu.'
          : 'Alert: your net cash flow is negative! Trim pleasedads or raise income to avoid high-APR debt.',
      });
    }

    if (expenseSplit.liability > 0) {
      list.push({
        kind: 'warn',
        text: sl
          ? `Obveznosti in obroki ti ta mesec vzamejo ${formatEUR(expenseSplit.liability, lang)}. Odplačilo najdražjega dolga takoj poveča tvoj denarni tok.`
          : `Liabilities and debt payments cost ${formatEUR(expenseSplit.liability, lang)} this month. Paying down the highest APR boosts cash flow immediately.`,
      });
    }
    return list;
  }, [metrics, expenseSplit, lang, sl]);

  return (
    <div className="space-y-8">
      {/* Header row with Demo switch */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#14875B] dark:text-[#3DCB8F]">
            {sl ? 'Osebni finančni izkaz' : 'Personal Financial Statement'}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#161A17] sm:text-4xl dark:text-[#F2EFE7]">
            {UI_TEXT.dashboard.title[lang]}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#5B625D] dark:text-[#A2ACA6]">
            {UI_TEXT.dashboard.subtitle[lang]}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleDemo}
          className={`inline-flex items-center gap-2 self-start rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
            state.useDemo
              ? 'border-[#E8700E] bg-[#E8700E]/12 text-[#B85404] hover:bg-[#E8700E]/20 dark:border-[#FF9A3D] dark:text-[#FF9A3D]'
              : 'border-[#DDD2BC] bg-[#FFFDF8] text-[#161A17] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:bg-[#161D1A] dark:text-[#F2EFE7]'
          }`}
        >
          <RefreshCw className="h-4 w-4" />
          {state.useDemo ? UI_TEXT.dashboard.clearDemo[lang] : UI_TEXT.dashboard.demoOff[lang]}
        </button>
      </div>

      {state.useDemo && (
        <div className="rounded-xl border border-[#E8700E]/40 bg-[#E8700E]/10 px-4 py-3 text-sm font-medium text-[#8F4003] dark:border-[#FF9A3D]/40 dark:bg-[#FF9A3D]/10 dark:text-[#FFD0A3]">
          {sl
            ? 'Ogledaš si vzorčne (demo) podatke. Dodaj svojo transakcijo ali klikni »Preklopi na moje podatke« za spremljanje osebnih številk.'
            : 'Viewing sample demo data. Add your own transaction or click "Switch to my data" to track your personal numbers.'}
        </div>
      )}

      {/* Top Grid: Escape Gauge + 4 KPIs + Insights/Challenge */}
      <section className="grid gap-6 lg:grid-cols-[316px_1fr]">
        <div className="surface-card flex flex-col items-center justify-center rounded-2xl p-6">
          <DualRingGauge
            escapePct={metrics.escapePct}
            freedomScore={metrics.freedomScore}
            lang={lang}
            size={218}
          />
          <div className="mt-5 w-full space-y-2.5 border-t border-[#DDD2BC] pt-4 text-xs dark:border-[#2B3631]">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#5B625D] dark:text-[#A2ACA6]">
                {sl ? 'Notranji obroč (Beg 1×)' : 'Inner ring (Escape 1×)'}
              </span>
              <span className="font-bold tabular-nums text-[#E8700E] dark:text-[#FF9A3D]">
                {formatEUR(metrics.passive, lang)} / {formatEUR(metrics.spending, lang)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#5B625D] dark:text-[#A2ACA6]">
                {sl ? 'Zunanji obroč (Svoboda 3×)' : 'Outer ring (Freedom 3×)'}
              </span>
              <span className="font-bold tabular-nums text-[#C8900A] dark:text-[#F1BA3C]">
                {metrics.freedomScore} / 100
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5">
          {/* 4 KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="surface-card rounded-2xl p-4">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
                <span>{UI_TEXT.dashboard.income[lang]}</span>
                <ArrowUpRight className="h-4 w-4 text-[#14875B] dark:text-[#3DCB8F]" />
              </div>
              <div className="mt-2 font-display text-2xl font-bold tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
                {formatEUR(metrics.income, lang)}
              </div>
              <div className="mt-1 text-xs font-medium text-[#5B625D] dark:text-[#A2ACA6]">
                {sl ? `Aktivni: ${formatEUR(metrics.active, lang)}` : `Active: ${formatEUR(metrics.active, lang)}`}
              </div>
            </div>

            <div className="surface-card rounded-2xl p-4">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
                <span>{UI_TEXT.dashboard.spending[lang]}</span>
                <ArrowDownRight className="h-4 w-4 text-[#D93D26] dark:text-[#F0644E]" />
              </div>
              <div className="mt-2 font-display text-2xl font-bold tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
                {formatEUR(metrics.spending, lang)}
              </div>
              <div className="mt-1 text-xs font-medium text-[#5B625D] dark:text-[#A2ACA6]">
                {sl ? 'Cilj za 100 % beg' : 'Target for 100% escape'}
              </div>
            </div>

            <div className="surface-card rounded-2xl p-4">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
                <span>{UI_TEXT.dashboard.passive[lang]}</span>
                <Sparkles className="h-4 w-4 text-[#C8900A] dark:text-[#F1BA3C]" />
              </div>
              <div className="mt-2 font-display text-2xl font-bold tabular-nums text-[#14875B] dark:text-[#3DCB8F]">
                {formatEUR(metrics.passive, lang)}
              </div>
              <div className="mt-1 text-xs font-medium text-[#5B625D] dark:text-[#A2ACA6]">
                {sl ? `${metrics.escapePct} % tvojih stroškov` : `${metrics.escapePct}% of expenses`}
              </div>
            </div>

            <div className="surface-card rounded-2xl p-4">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
                <span>{UI_TEXT.dashboard.netFlow[lang]}</span>
                {metrics.netFlow >= 0 ? (
                  <CheckCircle2 className="h-4 w-4 text-[#14875B] dark:text-[#3DCB8F]" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-[#D93D26] dark:text-[#F0644E]" />
                )}
              </div>
              <div
                className={`mt-2 font-display text-2xl font-bold tabular-nums ${
                  metrics.netFlow >= 0
                    ? 'text-[#14875B] dark:text-[#3DCB8F]'
                    : 'text-[#D93D26] dark:text-[#F0644E]'
                }`}
              >
                {metrics.netFlow >= 0 ? '+' : ''}
                {formatEUR(metrics.netFlow, lang)}
              </div>
              <div className="mt-1 text-xs font-medium text-[#5B625D] dark:text-[#A2ACA6]">
                {metrics.netFlow >= 0
                  ? sl
                    ? 'Pozitiven tok za naložbe'
                    : 'Surplus ready to invest'
                  : sl
                    ? 'Deficit — preveri stroške'
                    : 'Deficit — review expenses'}
              </div>
            </div>
          </div>

          {/* Smart Insights & Daily Challenge */}
          <div className="grid gap-4 md:grid-cols-[1.35fr_0.9fr]">
            <div className="surface-card rounded-2xl p-5">
              <h2 className="font-display text-base font-bold text-[#161A17] dark:text-[#F2EFE7]">
                {UI_TEXT.dashboard.insightsTitle[lang]}
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                {insights.map((ins, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[#2C332E] dark:text-[#D9E0DC]">
                    {ins.kind === 'good' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#14875B] dark:text-[#3DCB8F]" />
                    ) : (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E8700E] dark:text-[#FF9A3D]" />
                    )}
                    <span className="leading-snug">{ins.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card flex flex-col justify-between rounded-2xl p-5">
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#C8900A] dark:text-[#F1BA3C]">
                  <span>{UI_TEXT.dashboard.dailyChallenge[lang]}</span>
                  <span>+30 XP · +20 CC</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#2C332E] dark:text-[#D9E0DC]">
                  {todayChallengeText}
                </p>
              </div>
              <button
                type="button"
                disabled={challengeDone}
                onClick={() => onCompleteDailyChallenge(todayKey)}
                className={`mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                  challengeDone
                    ? 'cursor-default bg-[#14875B]/15 text-[#14875B] dark:bg-[#3DCB8F]/15 dark:text-[#3DCB8F]'
                    : 'bg-[#14875B] text-white shadow-sm shadow-[#14875B]/20 hover:bg-[#0F6E49] dark:bg-[#2AA876] dark:text-[#0B1913]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {challengeDone
                  ? sl
                    ? 'Današnji izziv opravljen'
                    : 'Completed for today'
                  : sl
                    ? 'Označi kot opravljeno'
                    : 'Mark as completed'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Cashflow Flow Diagram */}
      <CashflowFlowDiagram
        activeIncome={metrics.active}
        passiveIncome={metrics.passive}
        expenses={metrics.spending}
        lang={lang}
      />

      {/* Visual Analytics: Interactive 6-Month Cashflow Chart + Allocation Breakdown */}
      <section className="grid gap-6 lg:grid-cols-[1.35fr_0.9fr]">
        <div className="surface-card rounded-2xl p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
                {sl ? '6-mesečni denarni tok' : '6-Month Cash Flow'}
              </h2>
              {focusedMonth && (
                <p className="mt-0.5 text-xs font-semibold tabular-nums text-[#5B625D] dark:text-[#A2ACA6]">
                  <span className="capitalize text-[#161A17] dark:text-[#F2EFE7]">{focusedMonth.label}:</span>{' '}
                  <span className="text-[#14875B] dark:text-[#3DCB8F]">+{formatEUR(focusedMonth.income, lang)}</span> ·{' '}
                  <span className="text-[#E8700E] dark:text-[#FF9A3D]">−{formatEUR(focusedMonth.expense, lang)}</span> ·{' '}
                  <span className="text-[#C8900A] dark:text-[#F1BA3C]">
                    {sl ? 'Pasivni' : 'Passive'} {formatEUR(focusedMonth.passive, lang)}
                  </span>
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold text-[#5B625D] dark:text-[#A2ACA6]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#14875B]" />
                {sl ? 'Prihodki' : 'Income'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#E8700E]" />
                {sl ? 'Stroški' : 'Expenses'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#C8900A]" />
                {sl ? 'Pasivni' : 'Passive'}
              </span>
            </div>
          </div>

          <div className="relative mt-5 grid h-56 grid-cols-6 items-end gap-2 border-b border-[#DDD2BC] pt-6 pb-2 dark:border-[#2B3631]">
            {/* Horizontal subtle reference lines */}
            <div className="pointer-events-none absolute inset-x-0 top-6 border-t border-dashed border-[#DDD2BC]/70 dark:border-[#2B3631]/70" />
            <div className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-[#DDD2BC]/70 dark:border-[#2B3631]/70" />

            {sixMonthSeries.map((m, idx) => {
              const incH = Math.max(5, Math.round((m.income / maxChartVal) * 100));
              const expH = Math.max(5, Math.round((m.expense / maxChartVal) * 100));
              const pasH = Math.max(3, Math.round((m.passive / maxChartVal) * 100));
              const selected = idx === activeMonthIdx;
              return (
                <button
                  key={m.ym}
                  type="button"
                  onMouseEnter={() => setActiveMonthIdx(idx)}
                  onFocus={() => setActiveMonthIdx(idx)}
                  onClick={() => setActiveMonthIdx(idx)}
                  className={`group flex h-full flex-col items-center justify-end gap-2 rounded-xl px-1 pt-2 transition-colors ${
                    selected ? 'bg-[#EDE5D4]/65 dark:bg-[#1E2723]/80' : 'hover:bg-[#EDE5D4]/40 dark:hover:bg-[#1E2723]/40'
                  }`}
                >
                  <div className="flex h-full w-full items-end justify-center gap-1">
                    <div
                      className="w-3 rounded-t-md bg-[#14875B] transition-all duration-300 sm:w-4 dark:bg-[#3DCB8F]"
                      style={{ height: `${incH}%` }}
                    />
                    <div
                      className="w-3 rounded-t-md bg-[#E8700E] transition-all duration-300 sm:w-4 dark:bg-[#FF9A3D]"
                      style={{ height: `${expH}%` }}
                    />
                    <div
                      className="w-2.5 rounded-t-md bg-[#C8900A] transition-all duration-300 sm:w-3 dark:bg-[#F1BA3C]"
                      style={{ height: `${pasH}%` }}
                    />
                  </div>
                  <span
                    className={`text-xs font-bold capitalize ${
                      selected
                        ? 'text-[#161A17] dark:text-[#F2EFE7]'
                        : 'text-[#5B625D] dark:text-[#A2ACA6]'
                    }`}
                  >
                    {m.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Expense Breakdown */}
        <div className="surface-card flex flex-col justify-between rounded-2xl p-6">
          <div>
            <h2 className="font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
              {sl ? 'Struktura odlivov (Izkaz)' : 'Expense Breakdown (Sheet)'}
            </h2>
            <p className="mt-1 text-xs text-[#5B625D] dark:text-[#A2ACA6]">
              {sl
                ? 'Loči nujne potrebe od želja in obveznosti (razvad), ki upočasnjujejo pobeg.'
                : 'Separate essential needs from wants and liabilities that slow your escape.'}
            </p>

            {/* Unified stacked proportion bar */}
            <div className="mt-4 flex h-3.5 w-full overflow-hidden rounded-full bg-[#EDE5D4] dark:bg-[#1E2723]">
              <div className="bg-[#2B63C9] transition-all duration-500" style={{ width: `${expenseSplit.needPct}%` }} />
              <div className="bg-[#E8700E] transition-all duration-500" style={{ width: `${expenseSplit.wantPct}%` }} />
              <div className="bg-[#D93D26] transition-all duration-500" style={{ width: `${expenseSplit.liabilityPct}%` }} />
            </div>

            <div className="mt-5 space-y-3.5">
              {[
                {
                  label: sl ? 'Potrebe (bivanje, hrana, prevoz)' : 'Needs (housing, food, transit)',
                  amount: expenseSplit.need,
                  pct: expenseSplit.needPct,
                  dot: 'bg-[#2B63C9]',
                },
                {
                  label: sl ? 'Želje (prosti čas, kave)' : 'Wants (lifestyle, outings)',
                  amount: expenseSplit.want,
                  pct: expenseSplit.wantPct,
                  dot: 'bg-[#E8700E]',
                },
                {
                  label: sl ? 'Obveznosti / Razvade (obroki, kartice)' : 'Liabilities / Pleasedads (debt)',
                  amount: expenseSplit.liability,
                  pct: expenseSplit.liabilityPct,
                  dot: 'bg-[#D93D26]',
                },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#2C332E] dark:text-[#D9E0DC]">
                    <span className={`h-2.5 w-2.5 rounded-xs ${row.dot}`} />
                    {row.label}
                  </span>
                  <span className="font-bold tabular-nums text-[#5B625D] dark:text-[#A2ACA6]">
                    {formatEUR(row.amount, lang)} · {row.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-inset mt-5 rounded-xl p-3.5 text-xs leading-relaxed text-[#4B534E] dark:text-[#B4BEB8]">
            <strong className="text-[#14875B] dark:text-[#3DCB8F]">RATESCAPE: </strong>
            {sl
              ? 'Vsako zmanjšanje obveznosti deluje dvojno — zviša tvoj mesečni presežek IN zniža prag za pobeg.'
              : 'Cutting liabilities helps twice — it grows monthly surplus AND lowers your escape threshold.'}
          </div>
        </div>
      </section>

      {/* Transaction Form + Smart Spending Limits & Recurring Bills */}
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <form id="tx-form-card" onSubmit={handleSubmitTx} className="surface-card rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
              {editingId ? UI_TEXT.dashboard.editTx[lang] : UI_TEXT.dashboard.addTx[lang]}
            </h2>
            {editingId ? (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-[#5B625D] hover:underline dark:text-[#A2ACA6]"
              >
                {sl ? 'Prekliči urejanje' : 'Cancel edit'}
              </button>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => applyQuickPreset('dividend')}
                  className="rounded-lg border border-[#DDD2BC] px-2.5 py-1 text-[11px] font-semibold text-[#14875B] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:text-[#3DCB8F] dark:hover:bg-[#1E2723]"
                >
                  + {sl ? 'Dividenda' : 'Dividend'}
                </button>
                <button
                  type="button"
                  onClick={() => applyQuickPreset('salary')}
                  className="rounded-lg border border-[#DDD2BC] px-2.5 py-1 text-[11px] font-semibold text-[#2B63C9] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:text-[#5C96FF] dark:hover:bg-[#1E2723]"
                >
                  + {sl ? 'Plača' : 'Salary'}
                </button>
                <button
                  type="button"
                  onClick={() => applyQuickPreset('pleasedad')}
                  className="rounded-lg border border-[#DDD2BC] px-2.5 py-1 text-[11px] font-semibold text-[#E8700E] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:text-[#FF9A3D] dark:hover:bg-[#1E2723]"
                >
                  − {sl ? 'Razvada' : 'Pleasedad'}
                </button>
              </div>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-[#EDE5D4] p-1 dark:bg-[#0E1311]">
            <button
              type="button"
              onClick={() => handleTypeSwitch('income')}
              className={`rounded-lg py-2 text-sm font-semibold transition-all ${
                txType === 'income'
                  ? 'bg-[#14875B] text-white shadow-xs'
                  : 'text-[#4B534E] hover:text-[#161A17] dark:text-[#A2ACA6]'
              }`}
            >
              {sl ? '+ Prihodek' : '+ Income'}
            </button>
            <button
              type="button"
              onClick={() => handleTypeSwitch('expense')}
              className={`rounded-lg py-2 text-sm font-semibold transition-all ${
                txType === 'expense'
                  ? 'bg-[#D93D26] text-white shadow-xs'
                  : 'text-[#4B534E] hover:text-[#161A17] dark:text-[#A2ACA6]'
              }`}
            >
              {sl ? '− Strošek' : '− Expense'}
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="text-xs font-bold text-[#4B534E] dark:text-[#B4BEB8]">
                {sl ? 'Opis' : 'Description'}
              </span>
              <input
                type="text"
                required
                placeholder={sl ? 'npr. Dividende ETF ali Najemnina' : 'e.g. ETF Dividends or Rent'}
                value={txTitle}
                onChange={(e) => setTxTitle(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DDD2BC] bg-[#F4EFE4] px-3 py-2.5 text-sm text-[#161A17] focus:border-[#14875B] dark:border-[#2B3631] dark:bg-[#0E1311] dark:text-[#F2EFE7]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-bold text-[#4B534E] dark:text-[#B4BEB8]">
                {sl ? 'Znesek (€)' : 'Amount (€)'}
              </span>
              <input
                type="number"
                required
                min={0.01}
                step="any"
                placeholder="120"
                value={txAmount}
                onChange={(e) => setTxAmount(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DDD2BC] bg-[#F4EFE4] px-3 py-2.5 text-sm font-bold tabular-nums text-[#161A17] focus:border-[#14875B] dark:border-[#2B3631] dark:bg-[#0E1311] dark:text-[#F2EFE7]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-bold text-[#4B534E] dark:text-[#B4BEB8]">
                {sl ? 'Datum' : 'Date'}
              </span>
              <input
                type="date"
                value={txDate}
                onChange={(e) => setTxDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DDD2BC] bg-[#F4EFE4] px-3 py-2.5 text-sm tabular-nums text-[#161A17] focus:border-[#14875B] dark:border-[#2B3631] dark:bg-[#0E1311] dark:text-[#F2EFE7]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-bold text-[#4B534E] dark:text-[#B4BEB8]">
                {sl ? 'Kategorija' : 'Category'}
              </span>
              <select
                value={txCategory}
                onChange={(e) => setTxCategory(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DDD2BC] bg-[#F4EFE4] px-3 py-2.5 text-sm text-[#161A17] focus:border-[#14875B] dark:border-[#2B3631] dark:bg-[#0E1311] dark:text-[#F2EFE7]"
              >
                {TX_CATEGORIES[txType].map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label[lang]}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-bold text-[#4B534E] dark:text-[#B4BEB8]">
                {sl ? 'RATESCAPE oznaka' : 'RATESCAPE Classification'}
              </span>
              <select
                value={txTag}
                onChange={(e) => setTxTag(e.target.value as TxTag)}
                className="mt-1 w-full rounded-xl border border-[#DDD2BC] bg-[#F4EFE4] px-3 py-2.5 text-sm text-[#161A17] focus:border-[#14875B] dark:border-[#2B3631] dark:bg-[#0E1311] dark:text-[#F2EFE7]"
              >
                {(txType === 'income'
                  ? (['active', 'passive'] as TxTag[])
                  : (['need', 'want', 'liability'] as TxTag[])
                ).map((tag) => (
                  <option key={tag} value={tag}>
                    {TX_TAG_LABELS[tag][lang]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#4B534E] dark:text-[#B4BEB8]">
              <input
                type="checkbox"
                checked={txRecurring}
                onChange={(e) => setTxRecurring(e.target.checked)}
                className="h-4 w-4 rounded accent-[#14875B]"
              />
              {sl ? 'Mesečno ponavljajoč vnos' : 'Recurring monthly entry'}
            </label>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#14875B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#14875B]/20 transition-all hover:bg-[#0F6E49] dark:bg-[#2AA876] dark:text-[#0B1913]"
            >
              <Plus className="h-4 w-4" />
              {editingId ? (sl ? 'Shrani spremembe' : 'Save changes') : sl ? 'Shrani vnos' : 'Save entry'}
            </button>
          </div>
        </form>

        {/* Smart Spending Limits + Recurring Bills */}
        <div className="space-y-6">
          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
                {UI_TEXT.dashboard.limitsTitle[lang]}
              </h2>
              <span className="text-[11px] font-semibold text-[#5B625D] dark:text-[#A2ACA6]">
                {sl ? 'Klikni znesek za urejanje' : 'Click cap to edit'}
              </span>
            </div>
            <div className="mt-4 space-y-4">
              {limitRows.map((row) => (
                <div key={row.id}>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-[#161A17] dark:text-[#F2EFE7]">{row.label}</span>
                    {editingLimitCat === row.category ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          min={10}
                          value={limitDraft}
                          onChange={(e) => setLimitDraft(e.target.value)}
                          className="w-20 rounded-md border border-[#DDD2BC] bg-[#F4EFE4] px-2 py-0.5 text-xs tabular-nums dark:border-[#2B3631] dark:bg-[#0E1311]"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const v = Number(limitDraft);
                            if (v >= 10) onUpdateLimit(row.category, v);
                            setEditingLimitCat(null);
                          }}
                          className="font-bold text-[#14875B] hover:underline dark:text-[#3DCB8F]"
                        >
                          OK
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingLimitCat(row.category);
                          setLimitDraft(String(row.limit));
                        }}
                        className="tabular-nums text-[#5B625D] hover:text-[#14875B] dark:text-[#A2ACA6]"
                      >
                        {formatEUR(row.spent, lang)} / {formatEUR(row.limit, lang)} ({row.pct}%)
                      </button>
                    )}
                  </div>

                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EDE5D4] dark:bg-[#1E2723]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        row.status === 'over'
                          ? 'bg-[#D93D26]'
                          : row.status === 'warn'
                            ? 'bg-[#E8700E]'
                            : 'bg-[#14875B]'
                      }`}
                      style={{ width: `${Math.min(100, row.pct)}%` }}
                    />
                  </div>

                  {row.status !== 'ok' && (
                    <p
                      className={`mt-1 flex items-center gap-1 text-xs font-semibold ${
                        row.status === 'over'
                          ? 'text-[#D93D26] dark:text-[#F0644E]'
                          : 'text-[#C86307] dark:text-[#FF9A3D]'
                      }`}
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {row.status === 'over'
                        ? sl
                          ? 'Presežena mesečna omejitev'
                          : 'Monthly cap exceeded'
                        : sl
                          ? 'Nad 80 % mesečne omejitve'
                          : 'Above 80% of monthly cap'}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-[#2B63C9] dark:text-[#5C96FF]" />
              <h2 className="font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
                {UI_TEXT.dashboard.billsTitle[lang]}
              </h2>
            </div>
            {recurringTxs.length === 0 ? (
              <p className="mt-2 text-xs text-[#5B625D] dark:text-[#A2ACA6]">
                {sl
                  ? 'Označi stalne stroške kot »Mesečno ponavljajoč vnos«, da jih spremljaš tukaj.'
                  : 'Check "Recurring monthly entry" on fixed bills to track them here.'}
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-[#DDD2BC] text-sm dark:divide-[#2B3631]">
                {recurringTxs.map((bill) => (
                  <li key={bill.id} className="flex items-center justify-between py-2.5">
                    <span className="font-medium text-[#2C332E] dark:text-[#D9E0DC]">{bill.title}</span>
                    <span className="font-bold tabular-nums text-[#D93D26] dark:text-[#F0644E]">
                      −{formatEUR(bill.amount, lang)}/{sl ? 'mes' : 'mo'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Transaction Ledger */}
      <section className="surface-card rounded-2xl p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
            {sl ? 'Zadnji vnosi denarnega toka' : 'Recent Cash Flow Entries'}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5B625D]" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={sl ? 'Išči vnos...' : 'Search entries...'}
                className="rounded-xl border border-[#DDD2BC] bg-[#F4EFE4] py-1.5 pr-3 pl-9 text-xs text-[#161A17] focus:border-[#14875B] dark:border-[#2B3631] dark:bg-[#0E1311] dark:text-[#F2EFE7]"
              />
            </div>

            {(['all', 'income', 'expense'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilterType(f)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filterType === f
                    ? 'bg-[#161A17] text-white dark:bg-[#F2EFE7] dark:text-[#0E1311]'
                    : 'bg-[#EDE5D4] text-[#4B534E] hover:bg-[#DDD2BC] dark:bg-[#1E2723] dark:text-[#B4BEB8]'
                }`}
              >
                {f === 'all'
                  ? sl
                    ? 'Vse'
                    : 'All'
                  : f === 'income'
                    ? sl
                      ? 'Prihodki'
                      : 'Income'
                    : sl
                      ? 'Stroški'
                      : 'Expenses'}
              </button>
            ))}
          </div>
        </div>

        {visibleTxs.length === 0 ? (
          <p className="mt-6 text-center text-sm text-[#5B625D] dark:text-[#A2ACA6]">
            {sl
              ? 'Ni še zapisanih transakcij. Dodaj prvi vnos v zgornjem obrazcu!'
              : 'No transactions logged yet. Add your first entry in the form above!'}
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#DDD2BC] text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:border-[#2B3631] dark:text-[#A2ACA6]">
                  <th className="py-2.5 pr-3">{sl ? 'Datum' : 'Date'}</th>
                  <th className="py-2.5 pr-3">{sl ? 'Opis' : 'Description'}</th>
                  <th className="py-2.5 pr-3">{sl ? 'Oznaka' : 'Type'}</th>
                  <th className="py-2.5 pr-3 text-right">{sl ? 'Znesek' : 'Amount'}</th>
                  {!state.useDemo && <th className="py-2.5 text-right">{sl ? 'Akcije' : 'Actions'}</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDD2BC]/65 dark:divide-[#2B3631]/65">
                {visibleTxs.map((tx) => (
                  <tr
                    key={tx.id}
                    className="transition-colors hover:bg-[#F4EFE4]/60 dark:hover:bg-[#1E2723]/50"
                  >
                    <td className="py-3 pr-3 text-xs tabular-nums text-[#5B625D] dark:text-[#A2ACA6]">
                      {tx.date}
                    </td>
                    <td className="py-3 pr-3 font-medium text-[#161A17] dark:text-[#F2EFE7]">
                      {tx.title}
                      {tx.recurring && (
                        <span className="ml-2 text-xs font-normal text-[#5B625D] dark:text-[#A2ACA6]">
                          · {sl ? 'Mesečno' : 'Monthly'}
                        </span>
                      )}
                    </td>
                    <td className="py-3 pr-3 text-xs font-semibold text-[#5B625D] dark:text-[#A2ACA6]">
                      {TX_TAG_LABELS[tx.tag][lang]}
                    </td>
                    <td
                      className={`py-3 pr-3 text-right font-display font-bold tabular-nums ${
                        tx.type === 'income'
                          ? 'text-[#14875B] dark:text-[#3DCB8F]'
                          : 'text-[#D93D26] dark:text-[#F0644E]'
                      }`}
                    >
                      {tx.type === 'income' ? '+' : '−'}
                      {formatEUR(tx.amount, lang)}
                    </td>
                    {!state.useDemo && (
                      <td className="py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleEditClick(tx)}
                            aria-label={sl ? 'Uredi' : 'Edit'}
                            className="rounded-lg p-1.5 text-[#5B625D] hover:bg-[#EDE5D4] hover:text-[#161A17] dark:text-[#A2ACA6] dark:hover:bg-[#1E2723]"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteTx(tx)}
                            aria-label={sl ? 'Izbriši' : 'Delete'}
                            className="rounded-lg p-1.5 text-[#5B625D] hover:bg-[#D93D26]/12 hover:text-[#D93D26] dark:text-[#A2ACA6]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
