import type { Lang } from './knowledgeAlbum';

export type TxType = 'income' | 'expense';
export type TxTag = 'active' | 'passive' | 'need' | 'want' | 'liability';

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  amount: number;
  type: TxType;
  category: string;
  tag: TxTag;
  recurring?: boolean;
}

export interface SpendingLimit {
  id: string;
  category: string;
  limit: number;
}

export interface AcademyState {
  lang: Lang;
  dark: boolean;
  boardTheme: 'race' | 'gold';
  xp: number;
  coins: number;
  streak: number;
  /** the streak that was broken last, until it is saved or a new one reaches 3 days */
  lostStreak: number;
  lastVisitDate: string;
  iqQuizScore: number | null;
  completedModules: string[];
  completedChallenges: string[];
  unlockedItems: string[];
  activeBadge: string;
  useDemo: boolean;
  baseline: {
    monthlyIncome: number;
    monthlyCosts: number;
    monthlyPassive: number;
  };
  transactions: Transaction[];
  limits: SpendingLimit[];
}

export const ACADEMY_STORAGE_KEY = 'ratescape-academy-v1';

export const TX_CATEGORIES: Record<TxType, { id: string; label: Record<Lang, string> }[]> = {
  income: [
    { id: 'salary', label: { sl: 'Plača / Študentsko delo', en: 'Salary / Job' } },
    { id: 'side', label: { sl: 'Dodatno delo / Projekt', en: 'Side Project' } },
    { id: 'dividends', label: { sl: 'Dividende & ETF', en: 'Dividends & ETFs' } },
    { id: 'rent_in', label: { sl: 'Najemnina / Posel', en: 'Rental / Business' } },
    { id: 'other_in', label: { sl: 'Drugi prihodki', en: 'Other Income' } },
  ],
  expense: [
    { id: 'housing', label: { sl: 'Bivanje & položnice', en: 'Housing & Bills' } },
    { id: 'food', label: { sl: 'Hrana & trgovina', en: 'Food & Groceries' } },
    { id: 'transport', label: { sl: 'Prevoz', en: 'Transport' } },
    { id: 'pleasedad', label: { sl: 'Razvade & zabava', en: 'Pleasedads & Fun' } },
    { id: 'subs', label: { sl: 'Naročnine', en: 'Subscriptions' } },
    { id: 'debt_pay', label: { sl: 'Obroki dolga / Kartica', en: 'Debt / Card Payment' } },
  ],
};

export const TX_TAG_LABELS: Record<TxTag, Record<Lang, string>> = {
  active: { sl: 'Aktivni dohodek', en: 'Active income' },
  passive: { sl: 'Sredstvo (Pasivni)', en: 'Asset (Passive)' },
  need: { sl: 'Potreba', en: 'Need' },
  want: { sl: 'Želja', en: 'Want' },
  liability: { sl: 'Razvada / Obveznost', en: 'Pleasedad / Liability' },
};

export interface StoreItem {
  id: string;
  kind: 'template' | 'theme' | 'badge';
  cost: number;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
  templateContent?: Record<Lang, string>;
  themeKey?: 'race' | 'gold';
  badgeIcon?: string;
}

export const STORE_ITEMS: StoreItem[] = [
  {
    id: 'tpl_budget',
    kind: 'template',
    cost: 0,
    title: { sl: 'Mesečni proračun 50/30/20', en: '50/30/20 Monthly Budget Sheet' },
    desc: {
      sl: 'Pripravljena tabela za Excel, Google Sheets ali Notion — takojšen pregled potreb, želja in naložb.',
      en: 'Ready-to-paste sheet for Excel, Google Sheets, or Notion — instant needs/wants/investing split.',
    },
    templateContent: {
      sl: `RATESCAPE ACADEMY — MESEČNI PRORAČUN (50 / 30 / 20)\n=====================================================\nKategorija\tCilj %\tNačrt (€)\tDejansko (€)\tOpomba\nNeto prihodek (Plača + Pasivni)\t100%\t1500\t\t\nPotrebe (Bivanje, hrana, prevoz)\t50%\t750\t\tOsnovni stroški\nŽelje in razvade (Pleasedad)\t30%\t450\t\tPazi na Lifestyle Creep!\nRezervni sklad + Naložbe (Sredstva)\t20%\t300\t\tPlačaj najprej sebi\n\nCILJ BEGA: Pasivni dohodek >= Skupni stroški (2 meseca zapored)\nOCENA SVOBODE 100: Pasivni dohodek >= 3x Skupni stroški`,
      en: `RATESCAPE ACADEMY — MONTHLY BUDGET (50 / 30 / 20)\n=====================================================\nCategory\tTarget %\tPlan (€)\tActual (€)\tNotes\nNet Income (Salary + Passive)\t100%\t1500\t\t\nNeeds (Housing, food, transport)\t50%\t750\t\tEssentials\nWants & Pleasedads\t30%\t450\t\tWatch lifestyle creep!\nEmergency Fund + Investing (Assets)\t20%\t300\t\tPay yourself first\n\nESCAPE TARGET: Passive Income >= Total Expenses (2 Paydays in a row)\nFREEDOM SCORE 100: Passive Income >= 3x Total Expenses`,
    },
  },
  {
    id: 'tpl_balance',
    kind: 'template',
    cost: 40,
    title: { sl: 'Osebna bilanca (Sredstva vs. Dolgovi)', en: 'Personal Balance Sheet (Assets vs. Debts)' },
    desc: {
      sl: 'Četrtletni pregled neto premoženja in pasivnega toka po vzoru izkaza iz igre RATESCAPE.',
      en: 'Quarterly net worth and passive cash flow worksheet modeled directly after the RATESCAPE sheet.',
    },
    templateContent: {
      sl: `RATESCAPE ACADEMY — OSEBNA BILANCA (IZKAZ)\n=====================================================\nSREDSTVA (Kaj imaš)\tVrednost (€)\tMesečni tok (€)\nVarčevalni račun (Rezerva)\t3000\t6\nIndeksni sklad (ETF)\t4500\t26\nDividendne delnice (DIVX)\t2000\t12\nNepremičnina / Posel\t0\t0\n\nOBVEZNOSTI (Kaj dolguješ)\tStanje (€)\tMesečni obrok (€)\tAPR %\nKreditna kartica\t0\t0\t36%\nBančno posojilo\t0\t0\t12%\nHipoteka\t0\t0\t4.5%\n\nNETO PREMOŽENJE = Skupaj Sredstva - Skupaj Obveznosti`,
      en: `RATESCAPE ACADEMY — PERSONAL BALANCE SHEET\n=====================================================\nASSETS (What you own)\tValue (€)\tMonthly Cash Flow (€)\nSavings Account (Reserve)\t3000\t6\nIndex Fund (ETF)\t4500\t26\nDividend Stocks (DIVX)\t2000\t12\nReal Estate / Business\t0\t0\n\nLIABILITIES (What you owe)\tBalance (€)\tMonthly Payment (€)\tAPR %\nCredit Card\t0\t0\t36%\nBank Loan\t0\t0\t12%\nMortgage\t0\t0\t4.5%\n\nNET WORTH = Total Assets - Total Liabilities`,
    },
  },
  {
    id: 'tpl_dealcheck',
    kind: 'template',
    cost: 60,
    title: { sl: 'Kontrolni seznam za naložbe (Deal Check)', en: 'Investment Deal Checklist' },
    desc: {
      sl: '7 vprašanj, preden vložiš evro — uporabno v resničnem življenju in na polju Priložnost v igri.',
      en: '7 checks before investing a euro — useful in real life and on every RATESCAPE Deal tile.',
    },
    templateContent: {
      sl: `RATESCAPE DEAL CHECKLIST (7 VPRAŠANJ)\n========================================\n1. Ali mi po pologu ostane vsaj 3 mesece rezervnega sklada?\n2. Kakšen je letni donos na polog (Letni tok / Polog)?\n3. Ali posel prinaša pozitiven tok tudi, če najamem vodjo (60%)?\n4. V kateri fazi je Gospodarska ura (Razcvet / Opozorilo / Zlom)?\n5. Kako bi sredstvo preneslo 20% padec prihodkov ali prazno stanovanje?\n6. Ali poznam izhodno strategijo (prodaja na ugodnem Trgu)?\n7. Ali sem razpršen ali dajem vse prihranke v eno samo naložbo?`,
      en: `RATESCAPE DEAL CHECKLIST (7 QUESTIONS)\n========================================\n1. After the down payment, do I still keep 3+ months of emergency reserve?\n2. What is the Cash-on-Cash ROI (Annual Net Cash Flow / Down Payment)?\n3. Does it still cash flow passively if managed (60% share)?\n4. What Economy Clock phase are we in (Boom / Warning / Crash)?\n5. Can I survive a 20% income drop or 2 months vacancy?\n6. What is my exit strategy if market prices surge?\n7. Am I diversified, or betting my whole stack on one asset?`,
    },
  },
  {
    id: 'theme_gold',
    kind: 'theme',
    cost: 75,
    themeKey: 'gold',
    title: { sl: 'Zlata plošča (Krog svobode tema)', en: 'Golden Freedom Board Theme' },
    desc: {
      sl: 'Topli zlati poudarki po navdihu zunanjega Kroga svobode iz igre RATESCAPE.',
      en: 'Warm golden surface accents inspired by the outer Freedom Ring of RATESCAPE.',
    },
  },
  {
    id: 'badge_investor',
    kind: 'badge',
    cost: 50,
    badgeIcon: 'investor',
    title: { sl: 'Značka: Pametni vlagatelj', en: 'Badge: Smart Investor' },
    desc: {
      sl: 'Opremi svojega miška z zlato naložbeno značko v vrstici napredka.',
      en: 'Equip your mouse profile with the Golden Investor emblem in your progress bar.',
    },
  },
  {
    id: 'badge_freedom',
    kind: 'badge',
    cost: 120,
    badgeIcon: 'freedom',
    title: { sl: 'Značka: Mojster Kroga svobode', en: 'Badge: Freedom Ring Master' },
    desc: {
      sl: 'Prestižna značka za tiste, ki obvladajo pasivni dohodek in Gospodarsko uro.',
      en: 'Prestigious emblem for players who master passive cash flow and the Economy Clock.',
    },
  },
];

export interface AchievementDef {
  id: string;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
  check: (state: AcademyState, syncedCardsCount: number, gamesEscaped: number) => boolean;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_iq',
    title: { sl: 'Prvi diagnoziran korak', en: 'First Financial Check' },
    desc: { sl: 'Opravi 60-sekundni Finančni IQ kviz.', en: 'Complete the 60-Second Financial IQ quiz.' },
    check: (s) => s.iqQuizScore !== null,
  },
  {
    id: 'ach_real_tx',
    title: { sl: 'Nadzor nad tokom', en: 'Cash Flow Tracker' },
    desc: { sl: 'Zabeleži vsaj 3 lastne transakcije (brez demo načina).', en: 'Log at least 3 personal transactions (non-demo).' },
    check: (s) => !s.useDemo && s.transactions.length >= 3,
  },
  {
    id: 'ach_passive',
    title: { sl: 'Prvi evro pasivnega toka', en: 'First Passive Euro' },
    desc: { sl: 'Dodaj svoj prvi vnos pasivnega dohodka ali sredstva.', en: 'Record your first passive income entry.' },
    check: (s) =>
      (!s.useDemo && s.transactions.some((t) => t.type === 'income' && t.tag === 'passive')) ||
      s.baseline.monthlyPassive > 0,
  },
  {
    id: 'ach_mod1',
    title: { sl: 'Diplomanec Modula 1', en: 'Module 1 Graduate' },
    desc: { sl: 'Opravi kviz v vsaj enem modulu Finančne šole.', en: 'Pass at least one Money School module quiz.' },
    check: (s) => s.completedModules.length >= 1,
  },
  {
    id: 'ach_all_mod',
    title: { sl: 'Mojster akademije', en: 'Academy Master' },
    desc: { sl: 'Opravi vseh 5 modulov Finančne šole.', en: 'Complete all 5 Money School modules.' },
    check: (s) => s.completedModules.length >= 5,
  },
  {
    id: 'ach_album15',
    title: { sl: 'Zbiratelj znanja (15/27)', en: 'Knowledge Collector (15/27)' },
    desc: { sl: 'Odkleni vsaj 15 od 27 kartic v Albumu znanja.', en: 'Unlock at least 15 of 27 cards in the Knowledge Album.' },
    check: (_s, cards) => cards >= 15,
  },
  {
    id: 'ach_escape',
    title: { sl: 'Pobeg v Krog svobode', en: 'Freedom Ring Escapee' },
    desc: { sl: 'Pobegni iz Podganje dirke v igri RATESCAPE (sinhronizirano).', en: 'Escape the Rat Race inside the RATESCAPE game (synced).' },
    check: (_s, _cards, escaped) => escaped >= 1,
  },
];

function formatDateOffset(monthsBack: number, day: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() - monthsBack);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(Math.min(day, 28)).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function getDemoTransactions(lang: Lang): Transaction[] {
  const sl = lang === 'sl';
  return [
    {
      id: 'demo-1',
      date: formatDateOffset(0, 5),
      title: sl ? 'Mesečna plača / Študentsko delo' : 'Monthly Salary / Job',
      amount: 1450,
      type: 'income',
      category: 'salary',
      tag: 'active',
      recurring: true,
    },
    {
      id: 'demo-2',
      date: formatDateOffset(0, 8),
      title: sl ? 'Dividendni ETF + DIVX izplačilo' : 'Dividend ETF + DIVX Payout',
      amount: 185,
      type: 'income',
      category: 'dividends',
      tag: 'passive',
      recurring: true,
    },
    {
      id: 'demo-3',
      date: formatDateOffset(0, 12),
      title: sl ? 'Spletni mini tečaj (sistem)' : 'Digital Mini-Course (System)',
      amount: 140,
      type: 'income',
      category: 'rent_in',
      tag: 'passive',
      recurring: true,
    },
    {
      id: 'demo-4',
      date: formatDateOffset(0, 3),
      title: sl ? 'Najemnina in stroški bivanja' : 'Rent & Utilities',
      amount: 520,
      type: 'expense',
      category: 'housing',
      tag: 'need',
      recurring: true,
    },
    {
      id: 'demo-5',
      date: formatDateOffset(0, 10),
      title: sl ? 'Hrana in osnovni nakupi' : 'Groceries & Food',
      amount: 265,
      type: 'expense',
      category: 'food',
      tag: 'need',
      recurring: false,
    },
    {
      id: 'demo-6',
      date: formatDateOffset(0, 14),
      title: sl ? 'Mestni prevoz in gorivo' : 'Transit & Commute',
      amount: 75,
      type: 'expense',
      category: 'transport',
      tag: 'need',
      recurring: true,
    },
    {
      id: 'demo-7',
      date: formatDateOffset(0, 16),
      title: sl ? 'Kave, kino in razvade' : 'Coffee, Outings & Pleasedads',
      amount: 145,
      type: 'expense',
      category: 'pleasedad',
      tag: 'want',
      recurring: false,
    },
    {
      id: 'demo-8',
      date: formatDateOffset(0, 18),
      title: sl ? 'Obrok telefona (razvada)' : 'Phone Installment (Liability)',
      amount: 48,
      type: 'expense',
      category: 'debt_pay',
      tag: 'liability',
      recurring: true,
    },
    // Previous months for realistic 6-month trend chart
    { id: 'demo-m1a', date: formatDateOffset(1, 5), title: sl ? 'Plača' : 'Salary', amount: 1420, type: 'income', category: 'salary', tag: 'active' },
    { id: 'demo-m1b', date: formatDateOffset(1, 10), title: sl ? 'Pasivni tok' : 'Passive flow', amount: 280, type: 'income', category: 'dividends', tag: 'passive' },
    { id: 'demo-m1c', date: formatDateOffset(1, 15), title: sl ? 'Mesečni stroški' : 'Monthly expenses', amount: 1120, type: 'expense', category: 'housing', tag: 'need' },
    { id: 'demo-m2a', date: formatDateOffset(2, 5), title: sl ? 'Plača' : 'Salary', amount: 1400, type: 'income', category: 'salary', tag: 'active' },
    { id: 'demo-m2b', date: formatDateOffset(2, 10), title: sl ? 'Pasivni tok' : 'Passive flow', amount: 245, type: 'income', category: 'dividends', tag: 'passive' },
    { id: 'demo-m2c', date: formatDateOffset(2, 15), title: sl ? 'Mesečni stroški' : 'Monthly expenses', amount: 1180, type: 'expense', category: 'housing', tag: 'need' },
    { id: 'demo-m3a', date: formatDateOffset(3, 5), title: sl ? 'Plača' : 'Salary', amount: 1380, type: 'income', category: 'salary', tag: 'active' },
    { id: 'demo-m3b', date: formatDateOffset(3, 10), title: sl ? 'Pasivni tok' : 'Passive flow', amount: 210, type: 'income', category: 'dividends', tag: 'passive' },
    { id: 'demo-m3c', date: formatDateOffset(3, 15), title: sl ? 'Mesečni stroški' : 'Monthly expenses', amount: 1090, type: 'expense', category: 'housing', tag: 'need' },
    { id: 'demo-m4a', date: formatDateOffset(4, 5), title: sl ? 'Plača' : 'Salary', amount: 1350, type: 'income', category: 'salary', tag: 'active' },
    { id: 'demo-m4b', date: formatDateOffset(4, 10), title: sl ? 'Pasivni tok' : 'Passive flow', amount: 175, type: 'income', category: 'dividends', tag: 'passive' },
    { id: 'demo-m4c', date: formatDateOffset(4, 15), title: sl ? 'Mesečni stroški' : 'Monthly expenses', amount: 1150, type: 'expense', category: 'housing', tag: 'need' },
    { id: 'demo-m5a', date: formatDateOffset(5, 5), title: sl ? 'Plača' : 'Salary', amount: 1350, type: 'income', category: 'salary', tag: 'active' },
    { id: 'demo-m5b', date: formatDateOffset(5, 10), title: sl ? 'Pasivni tok' : 'Passive flow', amount: 140, type: 'income', category: 'dividends', tag: 'passive' },
    { id: 'demo-m5c', date: formatDateOffset(5, 15), title: sl ? 'Mesečni stroški' : 'Monthly expenses', amount: 1210, type: 'expense', category: 'housing', tag: 'need' },
  ];
}

export function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function createDefaultState(): AcademyState {
  return {
    lang: 'sl',
    dark: false,
    boardTheme: 'race',
    xp: 0,
    coins: 50,
    streak: 1,
    lostStreak: 0,
    lastVisitDate: getTodayKey(),
    iqQuizScore: null,
    completedModules: [],
    completedChallenges: [],
    unlockedItems: ['tpl_budget'],
    activeBadge: 'starter',
    useDemo: true,
    baseline: {
      monthlyIncome: 1450,
      monthlyCosts: 1050,
      monthlyPassive: 325,
    },
    transactions: [],
    limits: [
      { id: 'lim-food', category: 'food', limit: 300 },
      { id: 'lim-pleasedad', category: 'pleasedad', limit: 150 },
      { id: 'lim-subs', category: 'subs', limit: 45 },
    ],
  };
}

export function loadAcademyState(): AcademyState {
  const fallback = createDefaultState();
  try {
    const raw = localStorage.getItem(ACADEMY_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const today = getTodayKey();
    let streak = Number(parsed.streak) || 1;
    let lostStreak = Number(parsed.lostStreak) || 0;
    if (parsed.lastVisitDate && parsed.lastVisitDate !== today) {
      const prev = new Date(parsed.lastVisitDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) streak += 1;
      else if (diffDays > 1) {
        if (streak >= 2) lostStreak = streak;
        streak = 1;
      }
      if (streak >= 3) lostStreak = 0;
    }
    return {
      ...fallback,
      ...parsed,
      streak,
      lostStreak,
      lastVisitDate: today,
      baseline: {
        ...fallback.baseline,
        ...(parsed.baseline || {}),
      },
      transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
      limits: Array.isArray(parsed.limits) && parsed.limits.length > 0 ? parsed.limits : fallback.limits,
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      completedChallenges: Array.isArray(parsed.completedChallenges) ? parsed.completedChallenges : [],
      unlockedItems: Array.isArray(parsed.unlockedItems) ? parsed.unlockedItems : ['tpl_budget'],
    };
  } catch {
    return fallback;
  }
}

export function saveAcademyState(state: AcademyState): void {
  try {
    localStorage.setItem(ACADEMY_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getLevelInfo(totalXP: number) {
  const level = Math.floor(totalXP / 150) + 1;
  const currentInLevel = totalXP % 150;
  const pct = Math.min(100, Math.round((currentInLevel / 150) * 100));
  return { level, currentInLevel, needed: 150, pct };
}

export function computeMonthlyMetrics(state: AcademyState) {
  const txs = state.useDemo ? getDemoTransactions(state.lang) : state.transactions;
  const now = new Date();
  const curYM = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const currentMonthTxs = txs.filter((t) => t.date.startsWith(curYM));

  if (currentMonthTxs.length === 0) {
    const income = state.baseline.monthlyIncome + state.baseline.monthlyPassive;
    const spending = state.baseline.monthlyCosts;
    const passive = state.baseline.monthlyPassive;
    const netFlow = income - spending;
    const escapePct = spending > 0 ? Math.min(100, Math.round((passive / spending) * 100)) : 0;
    const freedomScore = spending > 0 ? Math.min(100, Math.round((passive / (spending * 3)) * 100)) : 0;
    return {
      txs,
      currentMonthTxs,
      income,
      spending,
      passive,
      active: state.baseline.monthlyIncome,
      netFlow,
      escapePct,
      freedomScore,
      fromBaseline: true,
    };
  }

  let active = 0;
  let passive = 0;
  let spending = 0;

  for (const t of currentMonthTxs) {
    if (t.type === 'income') {
      if (t.tag === 'passive') passive += t.amount;
      else active += t.amount;
    } else {
      spending += t.amount;
    }
  }

  const income = active + passive;
  const netFlow = income - spending;
  const escapePct = spending > 0 ? Math.min(100, Math.round((passive / spending) * 100)) : passive > 0 ? 100 : 0;
  const freedomScore = spending > 0 ? Math.min(100, Math.round((passive / (spending * 3)) * 100)) : passive > 0 ? 100 : 0;

  return {
    txs,
    currentMonthTxs,
    income,
    spending,
    passive,
    active,
    netFlow,
    escapePct,
    freedomScore,
    fromBaseline: false,
  };
}
