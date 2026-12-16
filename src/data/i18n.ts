import type { Lang } from './knowledgeAlbum';

export const UI_TEXT = {
  nav: {
    home: { sl: 'Domov', en: 'Home' },
    dashboard: { sl: 'Plošča', en: 'Dashboard' },
    school: { sl: 'Šola', en: 'School' },
    store: { sl: 'Trgovina', en: 'Store' },
    showcase: { sl: 'Predstavitev', en: 'Showcase' },
    playGame: { sl: 'Igraj RATESCAPE', en: 'Play RATESCAPE' },
  },
  workspaceBar: {
    level: { sl: 'Stopnja', en: 'Level' },
    streak: { sl: 'Dni zapored', en: 'Day streak' },
    albumSynced: { sl: 'Album znanja', en: 'Knowledge Album' },
    lightMode: { sl: 'Svetli način', en: 'Light' },
    darkMode: { sl: 'Temni način', en: 'Dark' },
  },
  home: {
    eyebrow: {
      sl: 'Uradni spremljevalec družabne igre RATESCAPE · Od plače do svobode',
      en: 'Official companion to the live RATESCAPE board game · From payday to freedom',
    },
    title: {
      sl: 'Iz igre v resnično finančno svobodo.',
      en: 'Turn board-game strategy into real financial freedom.',
    },
    subtitle: {
      sl: 'Ratescape Academy povezuje pravila tvoje najljubše finančne igre z resničnim denarnim tokom: sledi svojemu pragu bega, odklepaj vseh 27 kartic znanja in preizkusi strategije v igri RATESCAPE.',
      en: 'Ratescape Academy bridges the live RATESCAPE game with your real-world cash flow: track your personal escape meter, unlock all 27 Knowledge Cards, and test strategies directly on the board.',
    },
    ctaQuiz: { sl: '60-sekundni Finančni IQ', en: '60-Second Financial IQ' },
    ctaPlay: { sl: 'Odpri igro RATESCAPE', en: 'Launch RATESCAPE Game' },
    ctaDashboard: { sl: 'Moja plošča bega', en: 'My Escape Dashboard' },
    syncHeading: { sl: 'Povezan napredek z igro RATESCAPE', en: 'Synced with your RATESCAPE game' },
    syncDesc: {
      sl: 'Kartice znanja in izkušnje, ki jih pridobiš v igri ali v akademiji, se samodejno sinhronizirajo v tej napravi.',
      en: 'Knowledge cards and progress earned in the board game or academy sync automatically on this device.',
    },
    gamesPlayed: { sl: 'Odigranih iger', en: 'Games played' },
    gamesEscaped: { sl: 'Pobegov v Krog', en: 'Ring escapes' },
    gamesWon: { sl: 'Zmag', en: 'Wins' },
    cardsUnlocked: { sl: 'Odklenjenih kartic', en: 'Cards unlocked' },
    resumeSaved: { sl: 'Nadaljuj shranjeno igro', en: 'Resume saved game' },
    baselineTitle: { sl: 'Izračunaj svoj osebni prag bega', en: 'Calculate your personal Escape Meter' },
    baselineSubtitle: {
      sl: 'Vnesi 3 okvirne mesečne številke — takoj vidiš, koliko odstotkov poti si že prehodil iz Podganje dirke.',
      en: 'Enter 3 quick monthly numbers to see how close you are to escaping the Rat Race.',
    },
    monthlyIncome: { sl: 'Mesečni prihodek (€)', en: 'Monthly income (€)' },
    monthlyCosts: { sl: 'Mesečni stroški (€)', en: 'Monthly expenses (€)' },
    monthlyPassive: { sl: 'Pasivni dohodek (€)', en: 'Passive income (€)' },
    saveBaseline: { sl: 'Shrani na mojo ploščo', en: 'Save to Dashboard' },
    pillarsTitle: { sl: 'Tri stebre do finančne samozavesti', en: 'Three pillars to financial confidence' },
  },
  dashboard: {
    title: { sl: 'Osebna plošča bega', en: 'Personal Escape Dashboard' },
    subtitle: {
      sl: 'Sledi resničnemu denarnemu toku po pravilih RATESCAPE: 100 % = beg iz Podganje dirke, 3× stroški = Ocena svobode 100.',
      en: 'Track real cash flow using RATESCAPE rules: 100% = Rat Race escape, 3× expenses = Freedom Score 100.',
    },
    demoOn: { sl: 'Demo podatki vklopljeni', en: 'Demo data active' },
    demoOff: { sl: 'Naloži demo primer', en: 'Load demo data' },
    clearDemo: { sl: 'Preklopi na moje podatke', en: 'Switch to my data' },
    income: { sl: 'Skupni prihodki', en: 'Total Income' },
    spending: { sl: 'Mesečni stroški', en: 'Monthly Spending' },
    passive: { sl: 'Pasivni dohodek', en: 'Passive Income' },
    netFlow: { sl: 'Čisti denarni tok', en: 'Net Cash Flow' },
    addTx: { sl: 'Dodaj transakcijo', en: 'Add transaction' },
    editTx: { sl: 'Uredi transakcijo', en: 'Edit transaction' },
    limitsTitle: { sl: 'Pametne omejitve porabe', en: 'Smart Spending Limits' },
    billsTitle: { sl: 'Ponavljajoči se stroški', en: 'Recurring Bills' },
    insightsTitle: { sl: 'Pametni vpogledi', en: 'Smart Insights' },
    dailyChallenge: { sl: 'Dnevni izziv', en: 'Daily Challenge' },
  },
  school: {
    title: { sl: 'Finančna šola & Album znanja', en: 'Money School & Knowledge Album' },
    subtitle: {
      sl: '5 praktičnih modulov, usklajenih s pravili RATESCAPE v2, 27 kartic znanja in učiteljski vodnik za 45-minutno uro.',
      en: '5 practical modules aligned with RATESCAPE v2 rules, all 27 Knowledge Cards, and a 45-minute classroom guide.',
    },
    tabModules: { sl: 'Moduli (5)', en: 'Modules (5)' },
    tabAlbum: { sl: 'Album znanja (27)', en: 'Knowledge Album (27)' },
    tabTeachers: { sl: 'Za učitelje', en: 'For Teachers' },
  },
  store: {
    title: { sl: 'Simulator svobode & CashCoin trgovina', en: 'Freedom Simulator & CashCoin Store' },
    subtitle: {
      sl: 'Preizkusi moč obrestno-obrestnega računa s svojimi številkami in zamenjaj CashCoine za predloge, teme in značke.',
      en: 'Test compound growth with your real numbers and redeem CashCoins for templates, themes, and badges.',
    },
  },
  game: {
    title: { sl: 'RATESCAPE — Družabna igra v živo', en: 'RATESCAPE — Live Board Game' },
    subtitle: {
      sl: 'Končna različica igre je na voljo takoj: preizkusi strategije iz akademije na plošči, zbiraj kartice znanja in pobegni v Krog svobode.',
      en: 'The finished game is live right here: apply Academy strategies on the board, collect Knowledge Cards, and escape to the Freedom Ring.',
    },
    launchBtn: { sl: 'Zaženi igro tukaj', en: 'Play Game Here' },
    closeGameBtn: { sl: 'Nazaj na pregled igre', en: 'Back to Game Overview' },
    syncNow: { sl: 'Osveži sinhronizacijo', en: 'Refresh Sync' },
  },
} as const;

export function formatEUR(value: number, lang: Lang): string {
  const rounded = Math.round(value);
  return new Intl.NumberFormat(lang === 'sl' ? 'sl-SI' : 'en-US', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(rounded);
}
