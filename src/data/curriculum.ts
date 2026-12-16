import type { Lang } from './knowledgeAlbum';

export interface QuizQuestion {
  q: Record<Lang, string>;
  options: Record<Lang, string[]>;
  correct: number;
  explain: Record<Lang, string>;
}

export interface AcademyModule {
  id: string;
  order: number;
  durationMin: number;
  rewardXP: number;
  rewardCoins: number;
  level: Record<Lang, string>;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  keyIdeas: Record<Lang, string[]>;
  scenarioTitle: Record<Lang, string>;
  scenarioBody: Record<Lang, string>;
  inGameConnection: Record<Lang, string>;
  unlocksCards: string[];
  quiz: QuizQuestion[];
}

export const QUICK_IQ_QUIZ: QuizQuestion[] = [
  {
    q: {
      sl: 'Kaj je najpomembnejša razlika med sredstvom in obveznostjo (razvado)?',
      en: 'What is the core difference between an asset and a liability (pleasedad)?',
    },
    options: {
      sl: [
        'Sredstvo je vedno dražje od obveznosti',
        'Sredstvo ti prinaša denar v žep, obveznost pa ga vsak mesec jemlje',
        'Obveznost obstaja samo, če imaš kreditno kartico',
      ],
      en: [
        'An asset always costs more than a liability',
        'An asset puts money into your pocket; a liability takes it out every month',
        'A liability only exists if you own a credit card',
      ],
    },
    correct: 1,
    explain: {
      sl: 'V RATESCAPE in v življenju šteje smer denarnega toka: sredstva ustvarjajo dohodek, razvade pa dodajajo stroške.',
      en: 'Both in RATESCAPE and real life, cash flow direction decides: assets pay you, liabilities cost you.',
    },
  },
  {
    q: {
      sl: 'V igri RATESCAPE pobegneš iz Podganje dirke v Krog svobode, ko:',
      en: 'In RATESCAPE, you escape the Rat Race into the Freedom Ring when:',
    },
    options: {
      sl: [
        'Dobiš najvišjo plačo na plošči',
        'Tvoj pasivni dohodek pokrije vse mesečne stroške na 2 zaporedna Plačilna dneva',
        'Na varčevalnem računu zbereš 10.000 €',
      ],
      en: [
        'You earn the highest salary on the board',
        'Your passive income covers all monthly expenses on 2 Paydays in a row',
        'You save €10,000 in a bank account',
      ],
    },
    correct: 1,
    explain: {
      sl: 'Pravilo 2 zaporednih Plačilnih dni preverja, da je tvoj pasivni dohodek res stabilen in ne le enkratna sreča.',
      en: 'The 2 consecutive Paydays rule proves your passive income is sustainable, not a one-turn fluke.',
    },
  },
  {
    q: {
      sl: 'Gospodarska ura se obrne na fazo OPOZORILO (1 krog pred Zlomom). Katera poteza je najpametnejša?',
      en: 'The Economy Clock turns to WARNING (1 round before Crash). What is the smartest move?',
    },
    options: {
      sl: [
        'Vzeti največje posojilo in kupiti špekulativno delnico na vrhu',
        'Zmanjšati dragi dolg, ohraniti gotovino in se pripraviti na cenejše priložnosti v Zlomu',
        'Prodati vsa stabilna sredstva in kupiti razvado',
      ],
      en: [
        'Take maximum debt to buy speculative stocks at peak prices',
        'Trim expensive debt, build cash reserves, and prepare for discounted deals in Crash',
        'Sell steady income assets to buy a luxury pleasedad',
      ],
    },
    correct: 1,
    explain: {
      sl: 'V fazi Opozorilo si ustvariš gotovinsko rezervo — tako preživiš Zlom brez prisilnega dolga in kupuješ ugodno.',
      en: 'Holding cash during Warning protects you in a Crash and lets you acquire discounted assets.',
    },
  },
  {
    q: {
      sl: 'Zakaj je kreditna kartica (~36 % letnih obresti) nevarna za mlade?',
      en: 'Why is a credit card (~36% APR) dangerous for young earners?',
    },
    options: {
      sl: [
        'Ker obrestno-obrestni račun dela PROTI tebi in hitro poje tvoj prosti tok',
        'Ker z njo ne moreš plačevati spletnih nakupov',
        'Ker znižuje vrednost tvoje plače pri delodajalcu',
      ],
      en: [
        'Because compound interest works AGAINST you and rapidly drains monthly cash flow',
        'Because it cannot be used for online purchases',
        'Because it lowers your gross wage from your employer',
      ],
    },
    correct: 0,
    explain: {
      sl: 'Visoke obresti vsak mesec rastejo — zato je odplačilo najdražjega dolga vedno eden najboljših »donosov«.',
      en: 'High APR compounds against you every month — paying off expensive debt is a guaranteed high return.',
    },
  },
];

export const ACADEMY_MODULES: AcademyModule[] = [
  {
    id: 'm1',
    order: 1,
    durationMin: 6,
    rewardXP: 100,
    rewardCoins: 45,
    level: { sl: 'Začetnik', en: 'Beginner' },
    title: {
      sl: 'Denarni tok, plača in past razvad',
      en: 'Cash Flow, Payday & the Pleasedad Trap',
    },
    subtitle: {
      sl: 'Zakaj višja plača sama po sebi ne prinese svobode — in kako ločiti sredstvo od razvade.',
      en: 'Why a bigger paycheck alone never brings freedom — and how to tell assets from liabilities.',
    },
    keyIdeas: {
      sl: [
        'Denarni tok = celotni prihodki (plača + pasivni) minus celotni mesečni stroški.',
        'Sredstvo ti vsak mesec prinaša denar (najemnina, dividenda, sistem); razvada (Pleasedad) ga jemlje.',
        'Inflacija življenjskega sloga pomeni, da ob višjem dohodku takoj dvigneš stroške — in prag svobode ti pobegne.',
        'Davki zmanjšajo razliko med bruto plačo in dejanskim neto izplačilom na Plačilnem dnevu.',
      ],
      en: [
        'Cash flow = total inflows (salary + passive) minus total monthly expenses.',
        'An asset feeds your wallet each month (rent, dividends, systems); a Pleasedad drains it.',
        'Lifestyle creep raises expenses right alongside raises — pushing your escape line further away.',
        'Taxes create a real gap between gross salary and the net paycheck you actually spend.',
      ],
    },
    scenarioTitle: {
      sl: 'Primer iz prakse: Luka in njegova prva študentska plača',
      en: 'Real scenario: Luka’s first steady student income',
    },
    scenarioBody: {
      sl: 'Luka začne zaslužiti 950 € neto na mesec. Če si takoj privošči najnovejši telefon na obroke, 4 naročnine in drago kavo vsak dan, mu stroški skočijo za 320 €/mesec. Če pa ohrani zmerne stroške in 250 € mesečno nameni za rezervo in prva sredstva, v enem letu zgradi 3.000 € finančne vzmeti.',
      en: 'Luka begins earning €950 net per month. Financing a flagship phone, four subscriptions, and daily pricey habits adds €320/month in lifestyle creep. Keeping costs steady and directing €250/month toward reserves and assets builds €3,000 of real leverage in one year.',
    },
    inGameConnection: {
      sl: 'V igri RATESCAPE polje Razvada (Pleasedad) ponudi mamljive nakupe, ki trajno zvišajo tvoje stroške. Nižji stroški pomenijo, da potrebuješ MANJ pasivnega dohodka za pobeg!',
      en: 'In RATESCAPE, Pleasedad tiles tempt you with lifestyle perks that permanently lift expenses. Keeping expenses lean means you need LESS passive income to escape!',
    },
    unlocksCards: ['cashflow', 'tax', 'creep', 'passive'],
    quiz: [
      {
        q: {
          sl: 'Kaj se zgodi s tvojim pragom bega, če kupiš razvado, ki ti doda 120 € mesečnih stroškov?',
          en: 'What happens to your escape threshold if a pleasedad adds €120 in monthly expenses?',
        },
        options: {
          sl: [
            'Prag bega ostane enak',
            'Zdaj potrebuješ 120 € več pasivnega dohodka vsak mesec, da pobegneš',
            'Tvoja plača se samodejno zviša',
          ],
          en: [
            'Your escape threshold stays unchanged',
            'You now need €120 more passive income every month to escape',
            'Your salary rises automatically',
          ],
        },
        correct: 1,
        explain: {
          sl: 'Vsak dodatni stalni strošek zviša mejo, ki jo mora preseči tvoj pasivni dohodek.',
          en: 'Every extra recurring expense lifts the bar your passive income must clear.',
        },
      },
      {
        q: {
          sl: 'Kateri od naštetih primerov je pravo SREDSTVO?',
          en: 'Which of these is a true income-producing ASSET?',
        },
        options: {
          sl: [
            'Športni avto na lizing z mesečnim obrokom 380 €',
            'Dividendna delnica, ki ti vsako četrtletje izplača delež dobička',
            'Drag računalnik, ki ga uporabljaš le za igre',
          ],
          en: [
            'A leased sports car with a €380 monthly payment',
            'A dividend stock that pays a share of profits every quarter',
            'An expensive gaming rig used only for entertainment',
          ],
        },
        correct: 1,
        explain: {
          sl: 'Dividendna delnica prinaša pozitiven denarni tok brez tvojega vsakodnevnega dela.',
          en: 'A dividend stock delivers positive cash flow without requiring your daily labor.',
        },
      },
      {
        q: {
          sl: 'Zakaj dva človeka z enako plačo 1.600 € dosežeta popolnoma različne rezultate?',
          en: 'Why can two people with the exact same €1,600 salary end up with wildly different wealth?',
        },
        options: {
          sl: [
            'Ker odloča prosti denarni tok, ki ga usmerita v sredstva, ne le višina plače',
            'Ker eden plačuje manjše davke na kavo',
            'Ker je inflacija različna za vsakega posameznika',
          ],
          en: [
            'Because wealth depends on the net surplus channeled into assets, not salary alone',
            'Because one pays lower coffee taxes',
            'Because inflation only applies to certain jobs',
          ],
        },
        correct: 0,
        explain: {
          sl: 'Razlika med dohodkom in stroški — in kam jo vložiš — določa hitrost tvoje finančne poti.',
          en: 'The gap between income and spending — and what you buy with it — drives your speed to freedom.',
        },
      },
    ],
  },
  {
    id: 'm2',
    order: 2,
    durationMin: 7,
    rewardXP: 110,
    rewardCoins: 50,
    level: { sl: 'Začetnik', en: 'Beginner' },
    title: {
      sl: 'Proračun 50/30/20, rezerva in moč obresti',
      en: '50/30/20 Budget, Emergency Shield & Compounding',
    },
    subtitle: {
      sl: 'Zgradi svoj ščit pred šoki, ukroti drage obresti in obrni obrestno-obrestni račun sebi v prid.',
      en: 'Build your shock shield, defeat expensive APR, and put compounding to work for you.',
    },
    keyIdeas: {
      sl: [
        'Proračun 50/30/20: 50 % potrebe, 30 % želje, 20 % (ali več!) rezerva in naložbe.',
        'Rezervni sklad 3–6 mesecev osnovnih stroškov na varčevalnem računu prepreči drage kredite ob šoku.',
        'Obrestna mera (APR) dela ZATE pri vlaganju in PROTI TEBI pri kreditni kartici (~36 % v igri).',
        'Dobri dolg financira donosno sredstvo; slabi dolg financira potrošnjo.',
      ],
      en: [
        '50/30/20 rule: 50% needs, 30% wants, 20% (or more!) toward reserves and investing.',
        'A 3–6 month emergency fund in a savings account stops life shocks from turning into debt.',
        'APR works FOR you in compounding investments and AGAINST you on credit cards (~36% in-game).',
        'Good debt funds cash-flowing assets; bad debt funds consumption.',
      ],
    },
    scenarioTitle: {
      sl: 'Primer iz prakse: Dve poti do 20.000 €',
      en: 'Real scenario: Two paths to €20,000',
    },
    scenarioBody: {
      sl: 'Sara začne pri 19 letih vlagati 120 € mesečno pri 7 % povprečnem letnem donosu. Po 10 letih je vložila 14.400 €, na računu pa ima ~20.770 € — več kot 6.300 € so same obresti na obresti! Če bi enak znesek plačevala za obresti na kreditni kartici, bi denar izgubljala v obratni smeri.',
      en: 'Sara starts investing €120/month at age 19 at a 7% average return. After 10 years she put in €14,400 and holds ~€20,770 — over €6,300 from compounding alone. Paying credit card interest runs that same engine in reverse.',
    },
    inGameConnection: {
      sl: 'V RATESCAPE imaš ločen Varčevalni račun (2,5 % APR), Bančno posojilo (12–14 % APR) in Kreditno kartico (~36 % APR). Najprej odplačaj kartico, rezerva pa naj te ščiti pred polji Življenje!',
      en: 'RATESCAPE separates Savings (2.5% APR), Bank Loans (12–14% APR), and Credit Card (~36% APR). Pay down card debt first and keep cash ready for Life tiles!',
    },
    unlocksCards: ['budget', 'debt', 'apr', 'emergency', 'savings', 'compound'],
    quiz: [
      {
        q: {
          sl: 'Kaj naj bo tvoj PRVI finančni korak pred agresivnim vlaganjem?',
          en: 'What should come FIRST before aggressive investing?',
        },
        options: {
          sl: [
            'Nakup najbolj tvegane delnice',
            'Zgraditi osnovni rezervni sklad in odplačati drago kreditno kartico',
            'Vzeti maksimalno bančno posojilo',
          ],
          en: [
            'Buying the riskiest speculative stock',
            'Building a basic emergency fund and clearing high-APR card debt',
            'Taking out the maximum bank loan',
          ],
        },
        correct: 1,
        explain: {
          sl: 'Rezerva te zaščiti pred nepredvidenimi stroški, odplačilo 36 % kartice pa prinese takojšen zagotovljen prihranek.',
          en: 'A reserve shields you from shocks, and paying off 36% APR debt beats almost any investment return.',
        },
      },
      {
        q: {
          sl: 'Zakaj ima zgodnji začetek pri obrestno-obrestnem računu tako veliko prednost?',
          en: 'Why does starting early give such a huge edge with compound interest?',
        },
        options: {
          sl: [
            'Ker banke mladim dajejo 50 % obresti',
            'Ker imajo zaslužene obresti več let časa, da same ustvarjajo nove obresti',
            'Ker inflacija ne velja za mlade',
          ],
          en: [
            'Because banks pay 50% interest to young people',
            'Because earned returns have far more years to earn returns of their own',
            'Because inflation does not affect young savers',
          ],
        },
        correct: 1,
        explain: {
          sl: 'Eksponentna rast se najmočneje pospeši v kasnejših letih — zgodnji štart kupi največ časa.',
          en: 'Exponential growth accelerates steepest in later years — starting early buys the most time.',
        },
      },
      {
        q: {
          sl: 'Kateri dolg je lahko "dobri dolg" v igri RATESCAPE?',
          en: 'Which loan can qualify as "good debt" in RATESCAPE?',
        },
        options: {
          sl: [
            'Kreditna kartica za nakup počitnic',
            'Hipoteka za stanovanje, katerega najemnina zanesljivo preseže obrok in stroške',
            'Posojilo za pokritje mesečnih kav in zabave',
          ],
          en: [
            'Credit card balance for a vacation',
            'A mortgage on a rental whose rent comfortably exceeds the mortgage and upkeep',
            'A loan to cover monthly outings and hobbies',
          ],
        },
        correct: 1,
        explain: {
          sl: 'Kadar sredstvo samo odplačuje dolg in ti še pušča pozitiven tok, vzvod deluje zate.',
          en: 'When the asset pays the loan itself and leaves positive cash flow, debt works in your favor.',
        },
      },
    ],
  },
  {
    id: 'm3',
    order: 3,
    durationMin: 8,
    rewardXP: 125,
    rewardCoins: 60,
    level: { sl: 'Standard', en: 'Standard' },
    title: {
      sl: '4 poti vlaganja v RATESCAPE',
      en: 'The 4 Investing Paths in RATESCAPE',
    },
    subtitle: {
      sl: 'Primerjaj nepremičnine, podjetja (sam ali z vodjo), borzo in lastne projekte kot strateg.',
      en: 'Compare real estate, businesses (solo vs. manager), stocks, and own projects like a strategist.',
    },
    keyIdeas: {
      sl: [
        'Nepremičnine: vložiš polog (down payment), preostanek krije hipoteka, najemnina gradi lastniški kapital (equity) in tok.',
        'Podjetje: vodiš ga sam (večji tok, a −15 % časa/plače) ALI najameš vodjo (60 % toka postane popolnoma pasivnega).',
        'Borza: dividendne delnice (DIVX) dajejo stalen pasivni tok; rastoče delnice (ON2U, GRO4, CRPT) pa kapitalski dobiček.',
        'Lastni projekt: vlagaš 3 Plačilne dneve, nato zagon pokaže tržni odziv (0,3× počasen, 1× soliden, 2× hit).',
      ],
      en: [
        'Real estate: pay a down payment, finance the rest with a mortgage, and earn rent plus growing equity.',
        'Business: run it yourself (higher payout, −15% salary time cost) OR hire a manager (60% becomes pure passive).',
        'Stocks: dividend shares (DIVX) feed Payday cash flow; growth tickers (ON2U, GRO4, CRPT) target price gains.',
        'Own project: fund over 3 Paydays, then launch into the market (0.3× slow, 1× solid, or 2× hit).',
      ],
    },
    scenarioTitle: {
      sl: 'Primer iz prakse: Katero priložnost izbrati s 6.000 €?',
      en: 'Real scenario: Choosing between deals with €6,000',
    },
    scenarioBody: {
      sl: 'Na mizi sta dve karti: (A) Garsonjera s pologom 5.500 € in +240 €/mesec čistega toka (52 % letni donos na polog), ali (B) Mini kavarna za 4.000 €, ki prinaša +350 €/mesec, če jo vodiš sam (−15 % plače), ali +210 €/mesec popolnoma pasivno z vodjo. Pameten igralec izračuna ROI na polog IN preveri vpliv na svoj čas!',
      en: 'Two cards appear: (A) A studio requiring €5,500 down for +€240/month net cash flow (52% cash-on-cash ROI), or (B) A small cafe for €4,000 paying +€350/month solo (−15% salary) or +€210/month passive with a manager. Smart players calculate cash-on-cash ROI AND time cost!',
    },
    inGameConnection: {
      sl: 'Na polju Priložnost (Deal) v RATESCAPE vedno primerjaj: letni tok ÷ polog = Cash-on-Cash donosnost. In pazi, koliko gotovine ti ostane za rezervo!',
      en: 'On every RATESCAPE Deal tile, compute annual cash flow ÷ down payment = Cash-on-Cash ROI, and check your remaining cash reserve!',
    },
    unlocksCards: ['invest', 'return', 'downpay', 'mortgage', 'equity', 'leverage', 'manager', 'launch', 'dividend'],
    quiz: [
      {
        q: {
          sl: 'Zakaj se v RATESCAPE pogosto splača najeti vodjo (manager) za kupljeno podjetje?',
          en: 'Why is hiring a manager for a business often a strong move in RATESCAPE?',
        },
        options: {
          sl: [
            'Ker vodja dela zastonj',
            'Ker ohraniš 100 % plače in 60 % dobička podjetja šteje kot pravi pasivni dohodek',
            'Ker izbriše vse tvoje kredite',
          ],
          en: [
            'Because managers work for free',
            'Because you keep 100% of your salary and 60% of profits count as true passive income',
            'Because it cancels all existing bank loans',
          ],
        },
        correct: 1,
        explain: {
          sl: 'Najem vodje spremeni samozaposlitev v sistem — tvoj čas ostane prost, pasivni tok pa te vodi k begu.',
          en: 'Delegating turns self-employment into a system — protecting your salary while building passive income.',
        },
      },
      {
        q: {
          sl: 'Vložiš 5.000 € pologa v nepremičnino, ki prinaša 150 € čistega mesečnega toka (1.800 €/leto). Kakšen je letni donos na polog?',
          en: 'You put €5,000 down on a rental paying €150 net cash flow/month (€1,800/year). What is your cash-on-cash return?',
        },
        options: {
          sl: ['18 %', '36 %', '3 %'],
          en: ['18%', '36%', '3%'],
        },
        correct: 1,
        explain: {
          sl: '1.800 € ÷ 5.000 € = 0,36 oziroma 36 % letnega donosa na vloženi lastni kapital!',
          en: '€1,800 ÷ €5,000 = 0.36, or a 36% annual cash-on-cash return on your down payment!',
        },
      },
      {
        q: {
          sl: 'Kaj pomeni lastniški kapital (equity) pri nepremičnini vredni 150.000 € s hipoteko 110.000 €?',
          en: 'What is your equity in a €150,000 property with a €110,000 mortgage?',
        },
        options: {
          sl: ['150.000 €', '40.000 €', '260.000 €'],
          en: ['€150,000', '€40,000', '€260,000'],
        },
        correct: 1,
        explain: {
          sl: 'Lastniški kapital = tržna vrednost (150.000 €) − preostala hipoteka (110.000 €) = 40.000 €.',
          en: 'Equity = market value (€150,000) − mortgage balance (€110,000) = €40,000.',
        },
      },
    ],
  },
  {
    id: 'm4',
    order: 4,
    durationMin: 7,
    rewardXP: 125,
    rewardCoins: 60,
    level: { sl: 'Standard', en: 'Standard' },
    title: {
      sl: 'Gospodarska ura, inflacija in obvladovanje tveganja',
      en: 'Economy Clock, Inflation & Risk Control',
    },
    subtitle: {
      sl: 'Nauči se brati gospodarske cikle, uporabiti indeksni sklad in zaščititi portfelj pred zlomi.',
      en: 'Learn to read economic cycles, harness index funds, and protect your portfolio through crashes.',
    },
    keyIdeas: {
      sl: [
        'Gospodarska ura teče skozi 5 faz: Razcvet → Normala → Opozorilo → Zlom → Okrevanje.',
        'Indeksni sklad (~7 % povprečno) in razpršitev znižujeta tveganje v primerjavi s špekulacijo v eno delnico.',
        'Inflacija tiho znižuje vrednost gotovine — dolgoročno te ščitijo le produktivna sredstva.',
        'Karma kartice v igri (10 % donacija) ponazarjajo, kako modre rezerve in dobrodelnost pomagajo v krizah.',
      ],
      en: [
        'The Economy Clock rotates through 5 phases: Boom → Normal → Warning → Crash → Recovery.',
        'Index funds (~7% avg) and diversification reduce risk compared to single-stock speculation.',
        'Inflation quietly shrinks idle cash — productive assets protect purchasing power over time.',
        'Karma cards in-game (from 10% Charity) show how goodwill and safety buffers help in crises.',
      ],
    },
    scenarioTitle: {
      sl: 'Primer iz prakse: Panika vs. pripravljenost v Zlomu',
      en: 'Real scenario: Panic vs. preparation in a Crash',
    },
    scenarioBody: {
      sl: 'Ko cene delnic padejo za 35 %, prestrašen vlagatelj proda z izgubo. Pripravljen vlagatelj, ki je v fazi Opozorilo ohranil 25 % gotovine in razpršil naložbe, obdrži svoja stabilna sredstva in v Zlomu kupi kakovostne delnice ter nepremičnine na razprodaji.',
      en: 'When stocks drop 35%, panicked investors sell at a loss. A prepared investor who built cash during Warning and diversified holds steady assets and buys discounted shares and rentals during Crash.',
    },
    inGameConnection: {
      sl: 'V RATESCAPE vedno spremljaj ikono Gospodarske ure na vrhu plošče! Faza Opozorilo te 1 krog vnaprej posvari pred Zlomom — idealen čas za pripravo gotovine ali Karma kartice.',
      en: 'Always watch the Economy Clock at the top of the RATESCAPE board! Warning gives you 1 round notice before Crash — perfect time to stack cash or keep a Karma card.',
    },
    unlocksCards: ['spec', 'index', 'diversify', 'infl', 'cycle', 'karma'],
    quiz: [
      {
        q: {
          sl: 'Katera faza na Gospodarski uri v RATESCAPE pride tik pred Zlomom (Crash)?',
          en: 'Which Economy Clock phase comes right before Crash in RATESCAPE?',
        },
        options: {
          sl: ['Okrevanje (Recovery)', 'Opozorilo (Warning)', 'Razcvet (Boom)'],
          en: ['Recovery', 'Warning', 'Boom'],
        },
        correct: 1,
        explain: {
          sl: 'Faza Opozorilo ti daje 1 krog prednosti, da zmanjšaš dolg in pripraviš gotovino za priložnosti v Zlomu.',
          en: 'Warning gives you 1 full round to trim debt and ready cash for Crash-phase bargains.',
        },
      },
      {
        q: {
          sl: 'Zakaj je globalni indeksni sklad manj tvegan od ene same špekulativne delnice?',
          en: 'Why is a broad index fund less risky than a single speculative stock?',
        },
        options: {
          sl: [
            'Ker je razpršen na stotine podjetij hkrati, zato padec enega podjetja ne uniči portfelja',
            'Ker indeksni sklad nikoli ne more pasti niti za 1 %',
            'Ker ne potrebuje denarja za nakup',
          ],
          en: [
            'Because it spreads capital across hundreds of companies so one failure cannot wipe you out',
            'Because an index fund can never drop even 1%',
            'Because it requires zero capital to buy',
          ],
        },
        correct: 0,
        explain: {
          sl: 'Razpršitev odpravlja tveganje propada posameznega podjetja, hkrati pa ohranja dolgoročno rast trga.',
          en: 'Diversification eliminates single-company failure risk while capturing broad market growth.',
        },
      },
      {
        q: {
          sl: 'Kaj ti prinese donacija 10 % na polju Dobrodelnost v RATESCAPE?',
          en: 'What does donating 10% on a Charity tile earn you in RATESCAPE?',
        },
        options: {
          sl: [
            'Takojšnjo zmago',
            'Karma kartico (do 3), s katero lahko preskočiš Šok/Razvado ali zagotoviš uspešen met',
            'Brezplačno nepremičnino',
          ],
          en: [
            'An instant win',
            'A Karma card (max 3) to skip a Shock/Pleasedad or guarantee a risky roll/launch',
            'A free real estate property',
          ],
        },
        correct: 1,
        explain: {
          sl: 'Karma kartice so močno strateško orodje za obvladovanje negotovosti na plošči.',
          en: 'Karma cards are a powerful tactical safety net for managing board uncertainty.',
        },
      },
    ],
  },
  {
    id: 'm5',
    order: 5,
    durationMin: 7,
    rewardXP: 150,
    rewardCoins: 75,
    level: { sl: 'Napredni', en: 'Advanced' },
    title: {
      sl: 'Krog svobode, Ocena svobode 100 in tvoje sanje',
      en: 'The Freedom Ring, Freedom Score 100 & Your Dream',
    },
    subtitle: {
      sl: 'Kako preiti od osnovnega bega (1× stroški) do resnične finančne svobode (3× stroški) in velikih ciljev.',
      en: 'How to move from initial escape (1× expenses) to resilient freedom (3× expenses) and your Dream.',
    },
    keyIdeas: {
      sl: [
        'Prvi mejnik (Beg): pasivni dohodek pokrije 100 % mesečnih stroškov na 2 zaporedna Plačilna dneva.',
        'Drugi mejnik (Ocena svobode 100): pasivni dohodek doseže 3× mesečne stroške — varen blažilnik za celo življenje.',
        'V Krogu svobode Plačilni dan izplača 12× tvojega prostega toka, kar omogoča velike podvige (Ventures) in nakup Sanj.',
        'Neto premoženje in denarni tok delujeta skupaj: zgradi sisteme, nato financiraj svoje resnične življenjske sanje.',
      ],
      en: [
        'Milestone 1 (Escape): passive income covers 100% of monthly expenses on 2 Paydays in a row.',
        'Milestone 2 (Freedom Score 100): passive income reaches 3× monthly expenses — a resilient lifelong margin.',
        'In the Freedom Ring, Freedom Payday pays 12× your free cash flow, unlocking big Ventures and your Dream.',
        'Net worth and cash flow work together: build reliable systems first, then fund your real life goals.',
      ],
    },
    scenarioTitle: {
      sl: 'Primer iz prakse: Zakaj 3× stroški in ne le 1×?',
      en: 'Real scenario: Why aim for 3× expenses instead of just 1×?',
    },
    scenarioBody: {
      sl: 'Če so tvoji mesečni stroški 1.200 € in tvoj pasivni dohodek 1.200 €, si na meji: en večji šok ali inflacija te lahko vrne nazaj na začetek. Ko pa gradiš naprej do 2× ali 3× (3.600 €/mesec), imaš popoln mir za naložbe, potovanja, družino in ustvarjanje brez strahu.',
      en: 'If monthly expenses are €1,200 and passive income is €1,200, one inflation spike or shock pushes you under. Scaling toward 2× or 3× (€3,600/month) creates unshakeable margin for family, creativity, and dreams.',
    },
    inGameConnection: {
      sl: 'V RATESCAPE ima Krog svobode 16 zlatih polj: Zlati plačilni dan (12×), Podvig (Venture), Šok, Veter v jadra in Sanje (120k–500k €). Izberi svojo strategijo zmage!',
      en: 'In RATESCAPE, the outer Freedom Ring has 16 gold tiles: Freedom Payday (12×), Venture, Shock, Windfall, and Dream (€120k–€500k). Pick your path to victory!',
    },
    unlocksCards: ['networth', 'fscore'],
    quiz: [
      {
        q: {
          sl: 'Kdaj v igri RATESCAPE dosežeš Oceno svobode (Freedom Score) 100?',
          en: 'When do you reach Freedom Score 100 in RATESCAPE?',
        },
        options: {
          sl: [
            'Ko tvoj pasivni dohodek doseže 3× tvojih mesečnih stroškov',
            'Ko odigraš 100 krogov',
            'Ko imaš 100 € na računu',
          ],
          en: [
            'When your passive income reaches 3× your monthly expenses',
            'When you complete 100 rounds',
            'When you hold €100 in cash',
          ],
        },
        correct: 0,
        explain: {
          sl: '3× mesečnih stroškov v pasivnem dohodku pomeni izjemno finančno odpornost in eno od dveh poti do zmage!',
          en: '3× monthly expenses in passive income represents resilient independence — one of two win conditions!',
        },
      },
      {
        q: {
          sl: 'Kaj sta dva načina za zmago v Krogu svobode?',
          en: 'What are the two ways to win once inside the Freedom Ring?',
        },
        options: {
          sl: [
            'Doseči Oceno svobode 100 ALI kupiti svoje izbrane Sanje',
            'Prodati vse nepremičnine ALI vzeti 5 kreditov',
            'Dati 10 donacij ALI preskočiti 3 kroge',
          ],
          en: [
            'Reach Freedom Score 100 OR purchase your chosen Dream',
            'Sell all properties OR take 5 loans',
            'Donate 10 times OR skip 3 turns',
          ],
        },
        correct: 0,
        explain: {
          sl: 'Zmagaš lahko z izgradnjo pasivnega toka (Ocena svobode 100) ali z nakupom svojih izbranih Sanj.',
          en: 'You can win either by scaling passive cash flow to Freedom Score 100 or buying your chosen Dream.',
        },
      },
      {
        q: {
          sl: 'Kako se izračuna tvoje neto premoženje (Net Worth)?',
          en: 'How is your Net Worth calculated?',
        },
        options: {
          sl: [
            'Letna plača × 10',
            'Vsa sredstva in gotovina MINUS vsi dolgovi in obveznosti',
            'Samo znesek na tekočem računu',
          ],
          en: [
            'Annual salary × 10',
            'Total assets and cash MINUS all debts and liabilities',
            'Only your checking account balance',
          ],
        },
        correct: 1,
        explain: {
          sl: 'Neto premoženje združuje vrednost vseh tvojih sredstev in gotovine po odštetju vseh dolgov.',
          en: 'Net worth equals everything you own (cash + assets) minus everything you owe.',
        },
      },
    ],
  },
];
