export type Lang = 'sl' | 'en';

export type AlbumChapterId = 'money' | 'invest' | 'markets';

export interface KnowledgeCardDef {
  id: string;
  chapter: AlbumChapterId;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  inGame: Record<Lang, string>;
  inLife: Record<Lang, string>;
  moduleId: string;
}

export interface RatescapeGameProgress {
  v: number;
  xp: number;
  cards: Record<string, { at: number; src: string; seen?: boolean }>;
  games: {
    played: number;
    escaped: number;
    won: number;
    short: number;
    beg: number;
    std: number;
    adv: number;
  };
  log: Array<{ at: number; type: string; msg?: string }>;
}

export interface RatescapeActiveSave {
  round?: number;
  limit?: number;
  mode?: string;
  level?: string;
  savedAt?: number;
}

export const GAME_PROGRESS_KEY = 'ratescape-progress';
export const GAME_SAVE_KEY = 'ratescape-save';

export const ALBUM_CHAPTERS: Record<
  AlbumChapterId,
  { title: Record<Lang, string>; subtitle: Record<Lang, string> }
> = {
  money: {
    title: { sl: 'Denar noter, denar ven', en: 'Money in, money out' },
    subtitle: {
      sl: 'Proračun, denarni tok, obresti in zaščita pred dolgovi',
      en: 'Budgeting, cash flow, interest rates, and debt defense',
    },
  },
  invest: {
    title: { sl: 'Vlaganje in sredstva', en: 'Investing & assets' },
    subtitle: {
      sl: 'Pasivni dohodek, nepremičnine, podjetja in lastni projekti',
      en: 'Passive income, real estate, businesses, and own projects',
    },
  },
  markets: {
    title: { sl: 'Trgi in Krog svobode', en: 'Markets & Freedom Ring' },
    subtitle: {
      sl: 'Gospodarski cikli, inflacija, razpršitev in Ocena svobode',
      en: 'Economic cycles, inflation, diversification, and Freedom Score',
    },
  },
};

export const KNOWLEDGE_CARDS: KnowledgeCardDef[] = [
  // Chapter 1: Money in, money out (9 cards)
  {
    id: 'budget',
    chapter: 'money',
    moduleId: 'm2',
    title: { sl: 'Proračun', en: 'Budget' },
    summary: {
      sl: 'Načrt, kam gre vsak evro pred začetkom meseca — potrebe, želje in naložbe.',
      en: 'A monthly plan assigning every euro before spending — needs, wants, and investments.',
    },
    inGame: {
      sl: 'Pred vsakim Plačilnim dnem vidiš svojo plačo, stroške in prosti denarni tok.',
      en: 'Before every Payday you track salary, expenses, and net monthly cash flow.',
    },
    inLife: {
      sl: 'Pravilo 50 / 30 / 20 ti pomaga, da prihranki ne ostanejo le tisto, kar naključno ostane.',
      en: 'The 50/30/20 split ensures savings happen first instead of hoping money is left over.',
    },
  },
  {
    id: 'cashflow',
    chapter: 'money',
    moduleId: 'm1',
    title: { sl: 'Denarni tok', en: 'Cash Flow' },
    summary: {
      sl: 'Razlika med vsem denarjem, ki priteče (plača + pasivni dohodek), in vsemi stroški.',
      en: 'The gap between total money coming in (salary + passive) and total monthly expenses.',
    },
    inGame: {
      sl: 'Pozitiven denarni tok te bogati na vsakem Plačilnem dnevu; negativen te potisne v posojilo.',
      en: 'Positive cash flow grows your cash every Payday; negative cash flow forces loans.',
    },
    inLife: {
      sl: 'Bogat ni tisti z najvišjo plačo, ampak tisti, ki mu vsak mesec ostane največ za sredstva.',
      en: 'Wealth is not how high your salary is, but how much surplus you convert into assets.',
    },
  },
  {
    id: 'tax',
    chapter: 'money',
    moduleId: 'm1',
    title: { sl: 'Davki', en: 'Taxes' },
    summary: {
      sl: 'Del dohodka, ki ga država pobere za javne storitve; različni dohodki so različno obdavčeni.',
      en: 'The share of income paid to fund public services; active and investment income are taxed differently.',
    },
    inGame: {
      sl: 'Bruto plača ni enaka neto izplačilu — davki zmanjšajo tvoj prosti tok pri vsaki plači.',
      en: 'Gross salary is not take-home pay — taxes reduce your cash flow on every Payday.',
    },
    inLife: {
      sl: 'Razumi razliko med bruto in neto ter dolgoročne davčne ugodnosti vlaganja.',
      en: 'Always budget from net income and learn long-term investment tax rules early.',
    },
  },
  {
    id: 'debt',
    chapter: 'money',
    moduleId: 'm2',
    title: { sl: 'Dobri in slabi dolg', en: 'Good vs. Bad Debt' },
    summary: {
      sl: 'Slabi dolg financira razvade in jemlje denar iz žepa; dobri dolg financira sredstvo z donosom.',
      en: 'Bad debt buys depreciating wants; good debt finances an asset whose income exceeds the payment.',
    },
    inGame: {
      sl: 'Bančno posojilo (12–14 %) je lahko odskočna deska za dober posel, kreditna kartica pa je past.',
      en: 'A bank loan (12–14%) can bridge a profitable deal, while credit card debt drains cash flow.',
    },
    inLife: {
      sl: 'Nikoli si ne izposojaj za stvari, ki izgubljajo vrednost — najprej odplačaj najdražje obresti.',
      en: 'Avoid borrowing for things that lose value, and pay off the highest-APR debt first.',
    },
  },
  {
    id: 'apr',
    chapter: 'money',
    moduleId: 'm2',
    title: { sl: 'Obrestna mera (EOM / APR)', en: 'Interest Rate (APR)' },
    summary: {
      sl: 'Letna cena izposojenega denarja. Pri kreditnih karticah hitro preseže 20–36 %.',
      en: 'The yearly cost of borrowing money. On credit cards, it often runs 20–36% APR.',
    },
    inGame: {
      sl: 'Razvade na kreditni kartici imajo ~36 % letnih obresti — hitro pojedo tvoj mesečni presežek.',
      en: 'Pleasedads put on the credit card carry ~36% APR, quickly eating your monthly surplus.',
    },
    inLife: {
      sl: 'Pred podpisom pogodbe vedno poglej efektivno obrestno mero (EOM), ne le mesečnega obroka.',
      en: 'Always compare total APR, not just the small monthly installment advertised.',
    },
  },
  {
    id: 'emergency',
    chapter: 'money',
    moduleId: 'm2',
    title: { sl: 'Rezervni sklad', en: 'Emergency Fund' },
    summary: {
      sl: '3 do 6 mesecev osnovnih življenjskih stroškov na varnem računu za nepredvidene šoke.',
      en: '3 to 6 months of essential living expenses held safely for unexpected life shocks.',
    },
    inGame: {
      sl: 'Ko stopiš na polje Življenje ali Šok, te gotovinska rezerva reši pred dragim posojilom.',
      en: 'When you land on Life or Shock tiles, a cash reserve prevents forced high-interest loans.',
    },
    inLife: {
      sl: 'Rezerva je tvoj finančni ščit — zaradi nje ti ob okvari ali izgubi dela ni treba prodajati naložb.',
      en: 'An emergency fund keeps you from selling investments at the worst moment during a crisis.',
    },
  },
  {
    id: 'savings',
    chapter: 'money',
    moduleId: 'm2',
    title: { sl: 'Varčevalni račun', en: 'Savings Account' },
    summary: {
      sl: 'Varen prostor za rezervo in kratkoročne cilje z zmernimi obrestmi in takojšnjim dostopom.',
      en: 'A safe place for reserves and short-term goals with modest interest and instant liquidity.',
    },
    inGame: {
      sl: 'V RATESCAPE prinaša 2,5 % letno obrestno mero brez tržnih nihanj.',
      en: 'In RATESCAPE, the savings account pays 2.5% APR with zero market volatility.',
    },
    inLife: {
      sl: 'Odličen za rezervni sklad, vendar dolgoročno običajno komaj sledi inflaciji.',
      en: 'Great for your emergency cushion, though over decades it rarely beats inflation alone.',
    },
  },
  {
    id: 'compound',
    chapter: 'money',
    moduleId: 'm2',
    title: { sl: 'Obrestno-obrestni račun', en: 'Compound Interest' },
    summary: {
      sl: 'Obresti na obresti — ko tvoj donos začne ustvarjati nov donos in rast postane eksponentna.',
      en: 'Interest earning interest — returns generate their own returns, creating exponential growth.',
    },
    inGame: {
      sl: 'Zgodnje vlaganje v indeksni sklad in ponovno vlaganje toka ustvari sneženo kepo.',
      en: 'Investing early into the index fund and reinvesting cash flow builds a powerful snowball.',
    },
    inLife: {
      sl: 'Čas je močnejši od zneska: 100 €/mesec od 20. leta pogosto prehiti 250 €/mesec od 35. leta.',
      en: 'Time beats size: investing €100/month from age 20 often beats €250/month starting at 35.',
    },
  },
  {
    id: 'creep',
    chapter: 'money',
    moduleId: 'm1',
    title: { sl: 'Inflacija življenjskega sloga', en: 'Lifestyle Creep' },
    summary: {
      sl: 'Past, ko ob vsaki povišici takoj zvišaš stroške in nikoli ne zgradiš pravega presežka.',
      en: 'The trap of raising your spending every time income rises, leaving zero extra freedom.',
    },
    inGame: {
      sl: 'Razvade (Pleasedad) zvišujejo mesečne stroške — višji stroški pa pomaknejo prag bega dlje stran!',
      en: 'Pleasedads add recurring expenses, pushing your Rat Race escape target even further away.',
    },
    inLife: {
      sl: 'Ko dobiš višji dohodek, vsaj polovico povišice usmeri v sredstva, preden povišaš standard.',
      en: 'Whenever income rises, route at least half the raise into assets before upgrading lifestyle.',
    },
  },

  // Chapter 2: Investing (9 cards)
  {
    id: 'invest',
    chapter: 'invest',
    moduleId: 'm3',
    title: { sl: 'Vlaganje', en: 'Investing' },
    summary: {
      sl: 'Nakup sredstev (nepremičnin, podjetij, delnic, projektov), ki s časom ustvarjajo dohodek ali vrednost.',
      en: 'Buying assets (real estate, businesses, stocks, projects) that produce cash flow or appreciate.',
    },
    inGame: {
      sl: 'Polje Priložnost (Deal) ti ponudi 4 poti: nepremičnine, posel, borzo ali lastni projekt.',
      en: 'Deal tiles offer 4 investing paths: real estate, business, stocks, or your own project.',
    },
    inLife: {
      sl: 'Najprej razumi, kako sredstvo služi denar in kakšno tveganje prevzemaš.',
      en: 'Never invest in something before understanding how it generates cash and what could go wrong.',
    },
  },
  {
    id: 'passive',
    chapter: 'invest',
    moduleId: 'm1',
    title: { sl: 'Pasivni dohodek', en: 'Passive Income' },
    summary: {
      sl: 'Redni denarni tok iz sredstev (najemnine, dividende, voden posel), ki teče brez prodaje tvojih ur.',
      en: 'Recurring cash flow from assets (rent, dividends, managed businesses) earned without trading hours.',
    },
    inGame: {
      sl: 'Ko pasivni dohodek na 2 zaporedna Plačilna dneva pokrije vse stroške, pobegneš v Krog svobode!',
      en: 'When passive income covers all expenses on 2 Paydays in a row, you escape to the Freedom Ring!',
    },
    inLife: {
      sl: 'Najprej zahteva aktiven trud ali kapital, nato pa postopoma prevzema tvoje mesečne račune.',
      en: 'It takes upfront capital or effort to build, then steadily replaces your monthly paycheck.',
    },
  },
  {
    id: 'return',
    chapter: 'invest',
    moduleId: 'm3',
    title: { sl: 'Donosnost (ROI / Cash-on-Cash)', en: 'Return on Investment' },
    summary: {
      sl: 'Koliko odstotkov letnega dobička ti prinese vloženi lastni denar.',
      en: 'The annual percentage gain your own invested cash earns back.',
    },
    inGame: {
      sl: 'Primerjaj letni denarni tok posla z zahtevanim pologom — nižja cena ni vedno boljši donos.',
      en: 'Compare annual cash flow against the required down payment — cheaper is not always higher ROI.',
    },
    inLife: {
      sl: 'Realistični dolgoročni donosi na delniških trgih so okoli 6–8 % letno; obljube o 50 % so alarm.',
      en: 'Long-term stock markets average ~6–8%/year; guaranteed 50% return promises are red flags.',
    },
  },
  {
    id: 'downpay',
    chapter: 'invest',
    moduleId: 'm3',
    title: { sl: 'Polog (Lastna udeležba)', en: 'Down Payment' },
    summary: {
      sl: 'Začetni del kupnine, ki ga plačaš iz lastne gotovine pri nakupu večjega sredstva.',
      en: 'The upfront portion of a purchase price paid from your own cash.',
    },
    inGame: {
      sl: 'Za nepremičnino ne potrebuješ celotne cene — le polog, preostanek krije hipoteka.',
      en: 'Buying real estate only requires the down payment in cash; a mortgage covers the rest.',
    },
    inLife: {
      sl: 'Prihranjen polog odpira vrata do večjih sredstev, vendar nikoli ne izprazni zadnjega evra rezerve.',
      en: 'Saving a solid down payment unlocks major assets, but keep your emergency fund intact.',
    },
  },
  {
    id: 'mortgage',
    chapter: 'invest',
    moduleId: 'm3',
    title: { sl: 'Hipoteka', en: 'Mortgage' },
    summary: {
      sl: 'Dolgoročno posojilo za nakup nepremičnine, zavarovano s samo nepremičnino.',
      en: 'A long-term loan used to buy real estate, backed by the property itself.',
    },
    inGame: {
      sl: 'Pri naložbeni nepremičnini najemnina pokrije obrok hipoteke, tebi pa ostane čisti mesečni tok.',
      en: 'On a good rental deal, tenant rent pays the mortgage and leaves positive net cash flow.',
    },
    inLife: {
      sl: 'Preveri stresni test: ali zmoreš obrok tudi, če je stanovanje 2 meseca prazno?',
      en: 'Always stress-test a mortgage: can you cover payments if the unit sits vacant for 2 months?',
    },
  },
  {
    id: 'equity',
    chapter: 'invest',
    moduleId: 'm3',
    title: { sl: 'Lastniški kapital (Equity)', en: 'Equity' },
    summary: {
      sl: 'Dejanski delež sredstva, ki je tvoj: tržna vrednost minus preostali dolg.',
      en: 'The portion of an asset you truly own: current market value minus remaining debt.',
    },
    inGame: {
      sl: 'Ko prodaš nepremičnino na ugodnem Trgu, v žep dobiš prav svoj lastniški kapital.',
      en: 'When you sell a property on a strong Market card, you pocket the equity after paying the mortgage.',
    },
    inLife: {
      sl: 'Lastniški kapital raste na dva načina: ko odplačuješ glavnico in ko sredstvu zraste vrednost.',
      en: 'Equity grows two ways: paying down loan principal and long-term asset appreciation.',
    },
  },
  {
    id: 'leverage',
    chapter: 'invest',
    moduleId: 'm3',
    title: { sl: 'Finančni vzvod', en: 'Leverage' },
    summary: {
      sl: 'Uporaba izposojenega kapitala za nadzor nad večjim sredstvom — poveča tako dobičke kot tveganje.',
      en: 'Using borrowed money to control a larger asset — amplifies both gains and potential losses.',
    },
    inGame: {
      sl: 'Vzvod pospeši pot do bega, vendar te ob zlomu trga prevelik dolg lahko ujame nepripravljenega.',
      en: 'Leverage accelerates your escape, but too much debt becomes dangerous during a Crash phase.',
    },
    inLife: {
      sl: 'Vzvod deluje zate le, kadar imaš pozitiven denarni tok in zdravo gotovinsko rezervo.',
      en: 'Leverage only works safely when backed by positive cash flow and a healthy cash cushion.',
    },
  },
  {
    id: 'manager',
    chapter: 'invest',
    moduleId: 'm3',
    title: { sl: 'Najeti vodja (Sistemi)', en: 'Hiring a Manager' },
    summary: {
      sl: 'Prenos vsakodnevnega vodenja posla na vodjo: del dobička oddaš, a pridobiš čas in pasivni tok.',
      en: 'Delegating daily operations to a manager: you share profits to turn active work into passive income.',
    },
    inGame: {
      sl: 'V RATESCAPE lahko posel vodiš sam (−15 % plače) ali najameš vodjo (obdržiš 60 % kot pasivni tok).',
      en: 'In RATESCAPE, run a business yourself (−15% salary) or hire a manager (60% becomes passive).',
    },
    inLife: {
      sl: 'Prava svoboda nastane, ko posel deluje po sistemih in ne potrebuje tvoje prisotnosti vsak dan.',
      en: 'True freedom comes from building systems that run reliably without requiring your daily hours.',
    },
  },
  {
    id: 'launch',
    chapter: 'invest',
    moduleId: 'm3',
    title: { sl: 'Zagon lastnega projekta', en: 'Launching a Project' },
    summary: {
      sl: 'Gradnja lastnega izdelka ali storitve zahteva več krogov vlaganja, preden trg pokaže rezultat.',
      en: 'Building your own product takes several rounds of investment before the market reveals demand.',
    },
    inGame: {
      sl: 'Projekt plačuješ 3 Plačilne dneve, nato kocka odloči zagon: počasen (0,3×), soliden (1×) ali hit (2×).',
      en: 'You fund a project over 3 Paydays, then roll for launch: slow (0.3×), solid (1×), or hit (2×).',
    },
    inLife: {
      sl: 'Podjetništvo nosi negotovost — zato znižaj začetne stroške in testiraj idejo pri resničnih kupcih.',
      en: 'Entrepreneurship carries uncertainty — keep burn low and validate demand with real customers.',
    },
  },

  // Chapter 3: Markets & Freedom (9 cards)
  {
    id: 'spec',
    chapter: 'markets',
    moduleId: 'm4',
    title: { sl: 'Špekulacija', en: 'Speculation' },
    summary: {
      sl: 'Stava na hitro rast cene brez stabilnega denarnega toka — visoko tveganje velikih nihanj.',
      en: 'Betting on rapid price swings without steady cash flow — high upside paired with steep drops.',
    },
    inGame: {
      sl: 'Delnice kot CRPT ali ON2U močno nihajo: poceni nakup v zlomu in prodaja v razcvetu prinese velik dobiček.',
      en: 'Volatile tickers like CRPT or ON2U swing wildly: buying during Crash and selling in Boom pays big.',
    },
    inLife: {
      sl: 'Za špekulacije nameni le majhen del portfelja, katerega padec te ponoči ne zbudi.',
      en: 'Limit speculative bets to a small slice of your portfolio you can afford to see drop sharply.',
    },
  },
  {
    id: 'dividend',
    chapter: 'markets',
    moduleId: 'm3',
    title: { sl: 'Dividende', en: 'Dividends' },
    summary: {
      sl: 'Del dobička, ki ga stabilna podjetja redno izplačujejo delničarjem kot pasivni dohodek.',
      en: 'A share of profits paid regularly by mature companies to shareholders as passive income.',
    },
    inGame: {
      sl: 'Dividendne delnice (DIVX) ti na vsakem Plačilnem dnevu dodajajo stalen pasivni tok.',
      en: 'Dividend stocks (DIVX) add steady passive cash flow on every single Payday.',
    },
    inLife: {
      sl: 'Redno ponovno vlaganje dividend močno pospeši rast tvojega dolgoročnega premoženja.',
      en: 'Reinvesting dividends buys more shares automatically, compounding your future payouts.',
    },
  },
  {
    id: 'index',
    chapter: 'markets',
    moduleId: 'm4',
    title: { sl: 'Indeksni sklad (ETF)', en: 'Index Fund (ETF)' },
    summary: {
      sl: 'Košarica stotin podjetij v eni naložbi — nizki stroški, široka razpršitev in stabilna dolgoročna rast.',
      en: 'A basket of hundreds of companies in one holding — low fees, broad diversification, steady growth.',
    },
    inGame: {
      sl: 'V portfelju prinaša ~7 % povprečne rasti in se giblje skupaj z Gospodarsko uro.',
      en: 'In your RATESCAPE portfolio it averages ~7% growth, moving alongside the Economy Clock.',
    },
    inLife: {
      sl: 'Za večino mladih vlagateljev je globalni indeksni ETF najbolj preprost in zanesljiv temelj.',
      en: 'For most young investors, a low-cost global index ETF is the cleanest long-term foundation.',
    },
  },
  {
    id: 'diversify',
    chapter: 'markets',
    moduleId: 'm4',
    title: { sl: 'Razpršitev (Diverzifikacija)', en: 'Diversification' },
    summary: {
      sl: 'Ne nosi vseh jajc v eni košari — razdeli premoženje med več različnih vrst sredstev.',
      en: 'Never keep all your eggs in one basket — spread capital across distinct asset types.',
    },
    inGame: {
      sl: 'Kombinacija nepremičnine, dividend, indeksnega sklada in rezerve preživi vsak tržni šok.',
      en: 'Combining rental property, dividends, index funds, and cash reserve survives any market shock.',
    },
    inLife: {
      sl: 'Ko ena panoga upade, druge stabilizirajo tvoj celoten dohodek in mirnost odločitev.',
      en: 'When one sector dips, uncorrelated assets keep your finances steady and emotions calm.',
    },
  },
  {
    id: 'infl',
    chapter: 'markets',
    moduleId: 'm4',
    title: { sl: 'Inflacija', en: 'Inflation' },
    summary: {
      sl: 'Postopna rast cen življenjskih stroškov, zaradi katere gotovina v predalu izgublja kupno moč.',
      en: 'The steady rise in living prices that silently erodes the buying power of idle cash.',
    },
    inGame: {
      sl: 'Na napredni ravni inflacija dviguje stroške — zato mora tvoj pasivni dohodek rasti hitreje od nje.',
      en: 'On higher levels inflation raises expenses — your assets must grow faster than rising costs.',
    },
    inLife: {
      sl: 'Pri 3 % inflaciji denar v 24 letih izgubi polovico kupne moči; produktivna sredstva te ščitijo.',
      en: 'At 3% inflation, idle cash loses half its purchasing power in ~24 years; assets protect you.',
    },
  },
  {
    id: 'cycle',
    chapter: 'markets',
    moduleId: 'm4',
    title: { sl: 'Gospodarska ura (Cikli)', en: 'Economy Clock (Cycles)' },
    summary: {
      sl: 'Gospodarstvo se giblje v valovih: razcvet, normala, opozorilo, zlom in okrevanje.',
      en: 'Economies move in waves: Boom, Normal, Warning, Crash, and Recovery.',
    },
    inGame: {
      sl: 'Opazuj fazo Opozorilo (1 krog pred Zlomom): zmanjšaj dolg, zberi gotovino in kupuj na razprodaji!',
      en: 'Watch the Warning phase (1 round before Crash): trim debt, hold cash, and buy deals on sale!',
    },
    inLife: {
      sl: 'Krize niso konec sveta, ampak naraven del cikla — pripravljeni vlagatelji takrat kupujejo ceneje.',
      en: 'Downturns are a recurring cycle phase — prepared investors stay calm and buy quality cheaper.',
    },
  },
  {
    id: 'networth',
    chapter: 'markets',
    moduleId: 'm5',
    title: { sl: 'Neto premoženje', en: 'Net Worth' },
    summary: {
      sl: 'Vse, kar imaš v lasti (gotovina + vrednost sredstev), minus vse, kar dolguješ.',
      en: 'Everything you own (cash + market value of assets) minus everything you owe.',
    },
    inGame: {
      sl: 'Visoko neto premoženje kaže tvojo moč, a šele denarni tok ti odpre vrata v Krog svobode.',
      en: 'Net worth shows total wealth, while recurring passive cash flow unlocks the Freedom Ring.',
    },
    inLife: {
      sl: 'Enkrat četrtletno seštej svoja sredstva in dolgove — trend navzgor je pravi kompas napredka.',
      en: 'Calculate assets minus debts once a quarter — a steady upward trend is your true compass.',
    },
  },
  {
    id: 'karma',
    chapter: 'markets',
    moduleId: 'm4',
    title: { sl: 'Karma in dajanje', en: 'Karma & Giving' },
    summary: {
      sl: 'Premišljena radodarnost in etično delovanje ustvarjata zaupanje, odnose in nepričakovane priložnosti.',
      en: 'Thoughtful generosity and integrity build trust, community, and unexpected opportunities.',
    },
    inGame: {
      sl: 'Donacija 10 % na Dobrodelnosti ti prinese Karma kartico (do 3): preskoči Šok ali zagotovi uspeh.',
      en: 'Donating 10% on Charity earns a Karma card (max 3): skip a Shock, grab a Deal, or lock a roll.',
    },
    inLife: {
      sl: 'Ko imaš urejene finance, lahko redno namenjaš majhen delež za skupnost, ki ti veliko pomeni.',
      en: 'Once your financial base is solid, giving back a small share creates lasting impact.',
    },
  },
  {
    id: 'fscore',
    chapter: 'markets',
    moduleId: 'm5',
    title: { sl: 'Ocena svobode (Freedom Score)', en: 'Freedom Score' },
    summary: {
      sl: 'Merilo tvoje finančne neodvisnosti: 100 % pomeni, da pasivni dohodek doseže 3× tvojih stroškov.',
      en: 'Your financial independence gauge: hitting 100 means passive income equals 3× monthly expenses.',
    },
    inGame: {
      sl: 'V Krogu svobode zmagaš, ko dosežeš Oceno svobode 100 ALI kupiš svoje izbrane Sanje.',
      en: 'In the Freedom Ring you win by reaching Freedom Score 100 OR purchasing your chosen Dream.',
    },
    inLife: {
      sl: 'Najprej ciljaj na 100 % pokritja osnovnih stroškov (beg), nato na varnostni blažilnik za popolno svobodo.',
      en: 'Aim first for 100% expense coverage (escape), then build a multi-X safety margin for freedom.',
    },
  },
];

export function readGameProgress(): RatescapeGameProgress {
  const empty: RatescapeGameProgress = {
    v: 1,
    xp: 0,
    cards: {},
    games: { played: 0, escaped: 0, won: 0, short: 0, beg: 0, std: 0, adv: 0 },
    log: [],
  };
  try {
    const raw = localStorage.getItem(GAME_PROGRESS_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return {
      v: parsed.v ?? 1,
      xp: Number(parsed.xp) || 0,
      cards: parsed.cards && typeof parsed.cards === 'object' ? parsed.cards : {},
      games: {
        played: Number(parsed.games?.played) || 0,
        escaped: Number(parsed.games?.escaped) || 0,
        won: Number(parsed.games?.won) || 0,
        short: Number(parsed.games?.short) || 0,
        beg: Number(parsed.games?.beg) || 0,
        std: Number(parsed.games?.std) || 0,
        adv: Number(parsed.games?.adv) || 0,
      },
      log: Array.isArray(parsed.log) ? parsed.log : [],
    };
  } catch {
    return empty;
  }
}

export function readActiveGameSave(): RatescapeActiveSave | null {
  try {
    const raw = localStorage.getItem(GAME_SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      round: typeof parsed.round === 'number' ? parsed.round : undefined,
      limit: typeof parsed.limit === 'number' ? parsed.limit : undefined,
      mode: typeof parsed.mode === 'string' ? parsed.mode : undefined,
      level: typeof parsed.level === 'string' ? parsed.level : undefined,
      savedAt: typeof parsed.savedAt === 'number' ? parsed.savedAt : undefined,
    };
  } catch {
    return null;
  }
}

/**
 * Unlocks one or more Knowledge Album cards in the shared `ratescape-progress` key
 * without overwriting cards already unlocked inside the RATESCAPE board game.
 */
export function unlockGameKnowledgeCards(
  cardIds: string[],
  source: 'academy' | 'study' = 'academy'
): { progress: RatescapeGameProgress; newlyUnlocked: string[] } {
  const current = readGameProgress();
  const newlyUnlocked: string[] = [];
  const now = Date.now();
  const nextCards = { ...current.cards };

  for (const id of cardIds) {
    if (!nextCards[id]) {
      nextCards[id] = { at: now, src: source, seen: true };
      newlyUnlocked.push(id);
    }
  }

  if (newlyUnlocked.length > 0) {
    const nextProgress: RatescapeGameProgress = {
      ...current,
      xp: current.xp + newlyUnlocked.length * 15,
      cards: nextCards,
      log: [
        ...current.log.slice(-40),
        {
          at: now,
          type: 'academy_unlock',
          msg: newlyUnlocked.join(','),
        },
      ],
    };
    try {
      localStorage.setItem(GAME_PROGRESS_KEY, JSON.stringify(nextProgress));
    } catch {
      // Ignore storage quota errors cleanly
    }
    return { progress: nextProgress, newlyUnlocked };
  }

  return { progress: current, newlyUnlocked: [] };
}
