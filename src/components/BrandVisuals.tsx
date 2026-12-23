import React from 'react';
import { ChevronRight } from 'lucide-react';
import { formatEUR } from '../data/i18n';
import type { Lang } from '../data/knowledgeAlbum';

/** Sunglasses from the RAXDEV shop; every mouse in the academy wears them. */
export const MouseGlasses = React.createContext(false);

export type MouseMood = 'worried' | 'focused' | 'happy' | 'freedom';

interface MouseMascotProps {
  mood?: MouseMood;
  accent?: 'green' | 'gold' | 'orange';
  size?: number;
  badge?: string;
  animate?: boolean;
  className?: string;
}

/**
 * 100% Authentic RATESCAPE Board-Game Mouse Figurine SVG
 * Directly matched to the live RATESCAPE v2 token & brand mascot (pedestal, heart sweater,
 * curly pink tail, animated wiggling ears, expressive eyes/mouth, and Freedom Ring sparkles).
 */
export const MouseMascot: React.FC<MouseMascotProps> = ({
  mood = 'happy',
  accent = 'green',
  size = 64,
  badge,
  animate = true,
  className = '',
}) => {
  const glasses = React.useContext(MouseGlasses);
  const suitColor = {
    green: '#16a066',
    gold: '#c8900a',
    orange: '#e8700e',
  }[accent];

  // Map academy mood to exact RATESCAPE game mood levels (0..4)
  const moodLevel = {
    worried: 0,
    focused: 2,
    happy: 3,
    freedom: 4,
  }[mood];

  const fur = '#b99b83';
  const innerEar = '#f4b0b6';
  const muzzle = '#f1e2d2';
  const outline = '#6b4a3a';
  const eyeColor = '#2a1b16';
  const mouthFill = '#7a2e33';

  const earTransform =
    moodLevel === 0
      ? ['rotate(-9 -1.05 -.55)', 'rotate(9 1.05 -.55)']
      : moodLevel === 4
        ? ['rotate(11 -1.05 -.55)', 'rotate(-11 1.05 -.55)']
        : ['rotate(7 -1.05 -.55)', 'rotate(-7 1.05 -.55)'];

  const blushOpacity = [0.28, 0.45, 0.58, 0.75, 0.85][moodLevel];
  const svgHeight = Math.round(size * (8.75 / 7.2));

  return (
    <svg
      width={size}
      height={svgHeight}
      viewBox="-3.45 -5.65 7.2 8.75"
      fill="none"
      aria-hidden="true"
      className={`rs-mouse shrink-0 overflow-visible ${animate ? 'rs-mouse-alive' : ''} ${
        mood === 'freedom' ? 'rs-mouse-joy' : ''
      } ${className}`}
    >
      {/* Pedestal ground shadow */}
      <ellipse cx="0.3" cy="2.05" rx="3.1" ry="1.05" fill="#000000" opacity="0.28" />

      {/* 3D Circular Board Pedestal Base */}
      <path d="M-2.9 1.15V1.75A2.9 1 0 0 0 2.9 1.75V1.15Z" fill={suitColor} />
      <path d="M-2.9 1.15V1.75A2.9 1 0 0 0 2.9 1.75V1.15Z" fill="#000000" opacity="0.3" />
      <ellipse cy="1.15" rx="2.9" ry="1" fill={suitColor} />
      <ellipse cy="1.15" rx="2.9" ry="1" fill="none" stroke="#ffffff" strokeOpacity="0.38" strokeWidth="0.12" />
      <circle cx="0" cy="1.6" r="0.34" fill="#ffffff" />

      {/* Animated Mouse Body */}
      <g className="rs-mouse-body">
        {/* Curly Pink Tail */}
        <path
          d="M1.25 0.95C2.5 1.35 3.05 0.45 2.55 -0.35C2.2 -0.9 2.75 -1.5 3.1 -1.2"
          fill="none"
          stroke="#c99b8f"
          strokeWidth="0.3"
          strokeLinecap="round"
        />

        {/* Pink Feet */}
        <ellipse cx="-0.78" cy="1.15" rx="0.55" ry="0.3" fill={innerEar} stroke={outline} strokeWidth="0.11" strokeLinejoin="round" />
        <ellipse cx="0.78" cy="1.15" rx="0.55" ry="0.3" fill={innerEar} stroke={outline} strokeWidth="0.11" strokeLinejoin="round" />

        {/* Torso / Iconic Sweater */}
        <path
          d="M-1.7 1.05C-2 -0.35 -1.35 -1.4 0 -1.45C1.35 -1.4 2 -0.35 1.7 1.05Q0 1.5 -1.7 1.05Z"
          fill={suitColor}
          stroke={outline}
          strokeWidth="0.11"
          strokeLinejoin="round"
        />
        <path
          d="M0.55 -1.35C1.5 -1.15 1.95 -0.2 1.7 1.05Q1.2 1.25 0.7 1.3C1.15 0.4 1.1 -0.6 0.55 -1.35Z"
          fill="#000000"
          opacity="0.16"
        />
        <ellipse cx="-0.85" cy="-0.45" rx="0.42" ry="0.7" fill="#ffffff" opacity="0.17" />
        <ellipse cy="-1.3" rx="1.15" ry="0.36" fill={suitColor} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.14" />

        {/* Signature White Heart on Sweater */}
        <path
          d="M0 0.05C-0.32 -0.32 -0.66 0.02 0 0.5C0.66 0.02 0.32 -0.32 0 0.05Z"
          fill="#ffffff"
          opacity="0.88"
        />

        {/* Left Arm */}
        <g>
          <ellipse
            cx="-1.55"
            cy="-0.3"
            rx="0.42"
            ry="0.78"
            fill={suitColor}
            stroke={outline}
            strokeWidth="0.11"
            strokeLinejoin="round"
            transform="rotate(14 -1.55 -0.3)"
          />
          <circle cx="-1.4" cy="0.38" r="0.32" fill={muzzle} stroke={outline} strokeWidth="0.11" strokeLinejoin="round" />
        </g>

        {/* Right Waving Arm */}
        <g className="rs-mouse-arm">
          <ellipse
            cx="1.55"
            cy="-0.3"
            rx="0.42"
            ry="0.78"
            fill={suitColor}
            stroke={outline}
            strokeWidth="0.11"
            strokeLinejoin="round"
            transform="rotate(-14 1.55 -0.3)"
          />
          <circle cx="1.4" cy="0.38" r="0.32" fill={muzzle} stroke={outline} strokeWidth="0.11" strokeLinejoin="round" />
        </g>

        {/* Head Assembly */}
        <g transform="translate(0 -2.65)">
          {/* Ears */}
          <g className="rs-mouse-ears">
            <g transform={earTransform[0]}>
              <g className="rs-mouse-ear-l">
                <circle cx="-1.5" cy="-1.35" r="1.1" fill={fur} stroke={outline} strokeWidth="0.11" strokeLinejoin="round" />
                <circle cx="-1.45" cy="-1.3" r="0.7" fill={innerEar} />
                <path d="M-1.85 -1.7Q-1.6 -1.95 -1.25 -1.85" stroke="#ffffff" strokeWidth="0.12" fill="none" opacity="0.6" />
              </g>
            </g>
            <g transform={earTransform[1]}>
              <g className="rs-mouse-ear-r">
                <circle cx="1.5" cy="-1.35" r="1.1" fill={fur} stroke={outline} strokeWidth="0.11" strokeLinejoin="round" />
                <circle cx="1.45" cy="-1.3" r="0.7" fill={innerEar} />
              </g>
            </g>
          </g>

          {/* Optional Golden Freedom Crown Badge */}
          {(badge === 'freedom' || badge === 'investor') && (
            <path
              d="M-0.88 -1.55 L-0.55 -2.42 L0 -1.92 L0.55 -2.42 L0.88 -1.55 Z"
              fill="#f1ba3c"
              stroke="#7a5504"
              strokeWidth="0.12"
              strokeLinejoin="round"
            />
          )}

          {/* Main Head & Hair Tuft */}
          <ellipse cy="0" rx="1.85" ry="1.6" fill={fur} stroke={outline} strokeWidth="0.11" strokeLinejoin="round" />
          <path d="M-0.35 -1.5Q-0.2 -2.05 0.05 -1.62Q0.2 -2.1 0.42 -1.5" fill={fur} stroke={outline} strokeWidth="0.11" strokeLinejoin="round" />
          <ellipse cx="-0.55" cy="-0.85" rx="0.75" ry="0.34" fill="#ffffff" opacity="0.22" />

          {/* Cream Muzzle & Rosy Cheeks */}
          <ellipse cy="0.62" rx="0.98" ry="0.66" fill={muzzle} />
          <ellipse cx="-1.15" cy="0.52" rx="0.42" ry="0.26" fill="#f0848e" opacity={blushOpacity} />
          <ellipse cx="1.15" cy="0.52" rx="0.42" ry="0.26" fill="#f0848e" opacity={blushOpacity} />

          {/* Eyes */}
          {moodLevel === 4 ? (
            <>
              <path d="M-1.02 0.02Q-0.7 -0.48 -0.38 0.02" stroke={eyeColor} strokeWidth="0.19" fill="none" strokeLinecap="round" />
              <path d="M0.38 0.02Q0.7 -0.48 1.02 0.02" stroke={eyeColor} strokeWidth="0.19" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="-0.7" cy={moodLevel === 0 ? 0.02 : -0.05} rx="0.36" ry={moodLevel === 0 ? 0.4 : 0.46} fill={eyeColor} />
              <ellipse cx="0.7" cy={moodLevel === 0 ? 0.02 : -0.05} rx="0.36" ry={moodLevel === 0 ? 0.4 : 0.46} fill={eyeColor} />
              <circle cx="-0.82" cy={moodLevel === 0 ? -0.08 : -0.24} r={moodLevel === 3 ? 0.18 : 0.15} fill="#ffffff" />
              <circle cx="0.58" cy={moodLevel === 0 ? -0.08 : -0.24} r={moodLevel === 3 ? 0.18 : 0.15} fill="#ffffff" />
              <circle cx="-0.6" cy="0.12" r="0.05" fill="#ffffff" opacity="0.8" />
              <circle cx="0.76" cy="0.12" r="0.05" fill="#ffffff" opacity="0.8" />
              {moodLevel === 0 && (
                <path d="M-1.08 -0.62L-0.42 -0.86M1.08 -0.62L0.42 -0.86" stroke={outline} strokeWidth="0.13" strokeLinecap="round" />
              )}
            </>
          )}

          {/* Sunglasses (RAXDEV shop) */}
          {glasses && (
            <g>
              <path d="M-1.75 -0.34H1.75" stroke="#161a17" strokeWidth="0.2" strokeLinecap="round" />
              <path d="M-1.4 -0.36H-0.14V-0.02A0.63 0.6 0 0 1 -1.4 -0.02ZM0.14 -0.36H1.4V-0.02A0.63 0.6 0 0 1 0.14 -0.02Z" fill="#161a17" stroke="#161a17" strokeWidth="0.1" strokeLinejoin="round" />
              <path d="M-1.16 -0.12L-0.8 -0.12M0.38 -0.12L0.74 -0.12" stroke="#ffffff" strokeWidth="0.13" strokeLinecap="round" opacity="0.75" />
            </g>
          )}

          {/* Pink Nose */}
          <ellipse cy="0.42" rx="0.25" ry="0.18" fill="#df6b7b" />

          {/* Expressive Mouth */}
          {moodLevel === 0 ? (
            <path d="M-0.34 0.88Q0 0.62 0.34 0.88" stroke={outline} strokeWidth="0.12" fill="none" strokeLinecap="round" />
          ) : moodLevel === 2 ? (
            <path d="M-0.3 0.72Q-0.15 0.9 0 0.72Q0.15 0.9 0.3 0.72" stroke={outline} strokeWidth="0.1" fill="none" strokeLinecap="round" />
          ) : (
            <>
              <path
                d={moodLevel === 4 ? 'M-0.55 0.62Q0 1.5 0.55 0.62Z' : 'M-0.42 0.66Q0 1.24 0.42 0.66Z'}
                fill={mouthFill}
                stroke={outline}
                strokeWidth="0.08"
                strokeLinejoin="round"
              />
              <ellipse cy={moodLevel === 4 ? 1.02 : 0.95} rx={moodLevel === 4 ? 0.24 : 0.18} ry="0.11" fill="#ef8d98" />
            </>
          )}

          {/* Whiskers */}
          <g stroke={outline} strokeWidth="0.07" opacity="0.52" strokeLinecap="round">
            <path d="M-0.6 0.55L-1.95 0.3M-0.6 0.7L-1.9 0.85M0.6 0.55L1.95 0.3M0.6 0.7L1.9 0.85" />
          </g>

          {/* Twinkling Freedom Ring Gold Sparkles */}
          {moodLevel === 4 && (
            <>
              <path
                className="rs-mouse-sparkle"
                d="M-2.35 -2.02Q-2.27 -1.68 -1.93 -1.6Q-2.27 -1.52 -2.35 -1.18Q-2.43 -1.52 -2.77 -1.6Q-2.43 -1.68 -2.35 -2.02Z"
                fill="#ffd34d"
                stroke="#e9a91c"
                strokeWidth="0.06"
              />
              <path
                className="rs-mouse-sparkle rs-mouse-sparkle-delay"
                d="M2.45 -1.37Q2.51 -1.11 2.77 -1.05Q2.51 -0.99 2.45 -0.73Q2.39 -0.99 2.13 -1.05Q2.39 -1.11 2.45 -1.37Z"
                fill="#ffd34d"
                stroke="#e9a91c"
                strokeWidth="0.06"
              />
            </>
          )}
        </g>
      </g>
    </svg>
  );
};

interface RatescapeBrandLogoProps {
  mood?: MouseMood;
  accent?: 'green' | 'gold' | 'orange';
  badge?: string;
  size?: 'sm' | 'md' | 'lg';
  showAcademy?: boolean;
}

/**
 * Exact RATESCAPE Logo Lockup matching the live board game (authentic mouse figurine +
 * bold Fredoka RAT in emerald green & ESCAPE in warm orange + subtle Academy companion).
 */
export const RatescapeBrandLogo: React.FC<RatescapeBrandLogoProps> = ({
  mood = 'happy',
  accent = 'green',
  badge,
  size = 'md',
  showAcademy = true,
}) => {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 44 : 34;
  const wordmarkClass =
    size === 'sm'
      ? 'text-lg'
      : size === 'lg'
        ? 'text-3xl sm:text-4xl'
        : 'text-[22px]';

  return (
    <span className="group inline-flex items-center gap-2.5 select-none">
      <MouseMascot
        mood={mood}
        accent={accent}
        size={iconSize}
        badge={badge}
        className="drop-shadow-[0_2px_4px_rgba(22,26,23,0.16)] transition-transform duration-200 group-hover:-translate-y-0.5"
      />
      <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
        <span className={`font-display ${wordmarkClass} font-bold tracking-[0.015em] leading-none`}>
          <span className="text-[#14935F] dark:text-[#3DCB8F]">RAT</span>
          <span className="text-[#E8700E] dark:text-[#FF9A3D]">ESCAPE</span>
        </span>
        {showAcademy && (
          <span className="font-sans text-[11px] font-bold tracking-[0.14em] uppercase text-[#5B625D] dark:text-[#A2ACA6]">
            Academy
          </span>
        )}
      </span>
    </span>
  );
};

interface DualRingGaugeProps {
  escapePct: number;
  freedomScore: number;
  lang: Lang;
  size?: number;
}

/**
 * Tactile dual-ring RATESCAPE Board Gauge:
 * Outer ring = 16-tile Freedom Ring (Freedom Score 0-100 = 3x expenses)
 * Inner ring = 24-tile Rat Race (Escape 0-100% = 1x expenses)
 */
export const DualRingGauge: React.FC<DualRingGaugeProps> = ({
  escapePct,
  freedomScore,
  lang,
  size = 236,
}) => {
  const outerR = 96;
  const innerR = 74;
  const outerC = 2 * Math.PI * outerR;
  const innerC = 2 * Math.PI * innerR;
  const clampedEscape = Math.min(100, Math.max(0, escapePct));
  const clampedFreedom = Math.min(100, Math.max(0, freedomScore));
  const outerDash = outerC * (1 - clampedFreedom / 100);
  const innerDash = innerC * (1 - clampedEscape / 100);

  // Position of active marker dot on inner Rat Race ring
  const innerAngle = (-90 + (clampedEscape / 100) * 360) * (Math.PI / 180);
  const markerX = 118 + Math.cos(innerAngle) * innerR;
  const markerY = 118 + Math.sin(innerAngle) * innerR;

  const mood: MouseMood =
    escapePct >= 100 ? 'freedom' : escapePct >= 40 ? 'happy' : escapePct >= 15 ? 'focused' : 'worried';

  // Generate 16 subtle board tile ticks around outer ring
  const outerTicks = Array.from({ length: 16 }, (_, i) => {
    const a = ((i * 22.5 - 90) * Math.PI) / 180;
    return {
      x1: 118 + Math.cos(a) * 105,
      y1: 118 + Math.sin(a) * 105,
      x2: 118 + Math.cos(a) * 110,
      y2: 118 + Math.sin(a) * 110,
    };
  });

  return (
    <div className="relative inline-flex flex-col items-center">
      <svg
        width={size}
        height={size}
        viewBox="0 0 236 236"
        className="overflow-visible"
        role="img"
        aria-label={
          lang === 'sl'
            ? `Beg iz Podganje dirke ${escapePct} odstotkov, Ocena svobode ${freedomScore} od 100`
            : `Rat Race Escape ${escapePct} percent, Freedom Score ${freedomScore} of 100`
        }
      >
        <defs>
          <linearGradient id="freedomRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F1BA3C" />
            <stop offset="100%" stopColor="#C8900A" />
          </linearGradient>
          <linearGradient id="escapeRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={escapePct >= 100 ? '#3DCB8F' : '#FF9A3D'} />
            <stop offset="100%" stopColor={escapePct >= 100 ? '#14875B' : '#E8700E'} />
          </linearGradient>
        </defs>

        {/* Subtle outer board ticks */}
        {outerTicks.map((t, idx) => (
          <line
            key={idx}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke="currentColor"
            className="text-[#C8900A]/35 dark:text-[#F1BA3C]/30"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}

        {/* Outer Freedom Ring track */}
        <circle
          cx="118"
          cy="118"
          r={outerR}
          fill="none"
          stroke="currentColor"
          className="text-[#E6DEC9] dark:text-[#26312C]"
          strokeWidth="11"
        />
        <circle
          cx="118"
          cy="118"
          r={outerR}
          fill="none"
          stroke="url(#freedomRingGrad)"
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={outerC}
          strokeDashoffset={outerDash}
          transform="rotate(-90 118 118)"
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />

        {/* Inner Rat Race track */}
        <circle
          cx="118"
          cy="118"
          r={innerR}
          fill="none"
          stroke="currentColor"
          className="text-[#EDE5D4] dark:text-[#1E2723]"
          strokeWidth="14"
        />
        <circle
          cx="118"
          cy="118"
          r={innerR}
          fill="none"
          stroke="url(#escapeRingGrad)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={innerC}
          strokeDashoffset={innerDash}
          transform="rotate(-90 118 118)"
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />

        {/* Soft center medallion */}
        <circle
          cx="118"
          cy="118"
          r="58"
          fill="currentColor"
          className="text-[#FFFDF8] dark:text-[#161D1A]"
        />

        {/* Active progress token on inner track */}
        {clampedEscape > 2 && (
          <circle
            cx={markerX}
            cy={markerY}
            r="6"
            fill="#FFFDF8"
            stroke={escapePct >= 100 ? '#14875B' : '#E8700E'}
            strokeWidth="3"
          />
        )}
      </svg>

      {/* Center readout */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <MouseMascot
          mood={mood}
          accent={escapePct >= 100 ? 'gold' : 'green'}
          size={46}
        />
        <span className="font-display text-3xl font-bold leading-none tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
          {escapePct}%
        </span>
        <span className="mt-1 text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
          {escapePct >= 100
            ? lang === 'sl'
              ? 'Krog svobode'
              : 'Freedom Ring'
            : lang === 'sl'
              ? 'Beg iz dirke'
              : 'Rat Race Escape'}
        </span>
      </div>
    </div>
  );
};

interface CashflowDiagramProps {
  activeIncome: number;
  passiveIncome: number;
  expenses: number;
  lang: Lang;
}

/**
 * Visual Cashflow Statement Flow Diagram showing how Active & Passive Income
 * flow against Expenses — turning Kiyosaki / RATESCAPE mechanics into instant visual clarity.
 */
export const CashflowFlowDiagram: React.FC<CashflowDiagramProps> = ({
  activeIncome,
  passiveIncome,
  expenses,
  lang,
}) => {
  const sl = lang === 'sl';
  const totalIn = activeIncome + passiveIncome;
  const net = totalIn - expenses;
  const passiveCoverage = expenses > 0 ? Math.min(100, Math.round((passiveIncome / expenses) * 100)) : 0;

  return (
    <div className="surface-card rounded-2xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-bold text-[#161A17] dark:text-[#F2EFE7]">
            {sl ? 'Tok denarja (RATESCAPE izkaz)' : 'Cash Flow Diagram (RATESCAPE Sheet)'}
          </h2>
          <p className="mt-0.5 text-xs text-[#5B625D] dark:text-[#A2ACA6]">
            {sl
              ? 'Cilj: pasivni tok iz sredstev mora prehiteti mesečne stroške.'
              : 'Goal: passive cash flow from assets overtakes total monthly expenses.'}
          </p>
        </div>
        <span className="text-xs font-bold tabular-nums text-[#14875B] dark:text-[#3DCB8F]">
          {passiveCoverage >= 100
            ? sl
              ? 'Cilj bega dosežen'
              : 'Escape line crossed'
            : sl
              ? `${passiveCoverage} % pokritja stroškov`
              : `${passiveCoverage}% of expenses covered`}
        </span>
      </div>

      {/* 3-Column Connected Flow Diagram */}
      <div className="mt-5 grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
        {/* Column 1: Sources */}
        <div className="space-y-2.5">
          <div className="surface-inset rounded-xl p-3.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
              {sl ? 'Aktivni dohodek (Plača)' : 'Active Income (Paycheck)'}
            </div>
            <div className="mt-1 font-display text-xl font-bold tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
              {formatEUR(activeIncome, lang)}
            </div>
          </div>

          <div className="rounded-xl border border-[#14875B]/45 bg-[#14875B]/10 p-3.5 dark:border-[#3DCB8F]/40 dark:bg-[#3DCB8F]/10">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#14875B] dark:text-[#3DCB8F]">
              {sl ? 'Sredstva → Pasivni tok' : 'Assets → Passive Flow'}
            </div>
            <div className="mt-1 font-display text-xl font-bold tabular-nums text-[#0E6644] dark:text-[#7CE5B5]">
              +{formatEUR(passiveIncome, lang)}
            </div>
          </div>
        </div>

        {/* Connector 1 */}
        <div className="hidden justify-center md:flex">
          <ChevronRight className="h-5 w-5 text-[#14875B] dark:text-[#3DCB8F]" />
        </div>

        {/* Column 2: Monthly Pool vs Expenses */}
        <div className="surface-inset rounded-xl p-4 text-center">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
            {sl ? 'Mesečni stroški (Prag)' : 'Monthly Expenses (Bar)'}
          </div>
          <div className="mt-1 font-display text-2xl font-bold tabular-nums text-[#D93D26] dark:text-[#F0644E]">
            {formatEUR(expenses, lang)}
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#DDD2BC] dark:bg-[#2B3631]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#E8700E] to-[#14875B] transition-all duration-500"
              style={{ width: `${passiveCoverage}%` }}
            />
          </div>
          <div className="mt-1.5 text-[11px] font-semibold text-[#5B625D] dark:text-[#A2ACA6]">
            {sl ? 'Pasivni tok vs. Stroški' : 'Passive vs. Expenses'}
          </div>
        </div>

        {/* Connector 2 */}
        <div className="hidden justify-center md:flex">
          <ChevronRight className="h-5 w-5 text-[#E8700E] dark:text-[#FF9A3D]" />
        </div>

        {/* Column 3: Monthly Net Cash Flow Fuel */}
        <div
          className={`rounded-xl border p-4 text-center ${
            net >= 0
              ? 'border-[#C8900A]/45 bg-[#C8900A]/10 dark:border-[#F1BA3C]/40 dark:bg-[#F1BA3C]/10'
              : 'border-[#D93D26]/45 bg-[#D93D26]/10 dark:border-[#F0644E]/40 dark:bg-[#F0644E]/10'
          }`}
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
            {sl ? 'Gorivo za nova sredstva' : 'Monthly Investable Surplus'}
          </div>
          <div
            className={`mt-1 font-display text-2xl font-bold tabular-nums ${
              net >= 0 ? 'text-[#8F6504] dark:text-[#F1BA3C]' : 'text-[#B82D18] dark:text-[#F9A497]'
            }`}
          >
            {net >= 0 ? '+' : ''}
            {formatEUR(net, lang)}
          </div>
          <div className="mt-1 text-xs font-medium text-[#4B534E] dark:text-[#B4BEB8]">
            {net >= 0
              ? sl
                ? 'Vloži v nova sredstva → višji pasivni tok'
                : 'Buy assets → grow passive income'
              : sl
                ? 'Znižaj razvade za pozitiven tok'
                : 'Trim pleasedads to restore surplus'}
          </div>
        </div>
      </div>
    </div>
  );
};

export type EconomyPhase = 'boom' | 'normal' | 'warning' | 'crash' | 'recovery';

export interface EconomyPhaseMeta {
  id: EconomyPhase;
  label: Record<Lang, string>;
  color: string;
  angle: number;
  stocksEffect: Record<Lang, string>;
  dealsEffect: Record<Lang, string>;
  strategy: Record<Lang, string>;
}

export const ECONOMY_PHASES: EconomyPhaseMeta[] = [
  {
    id: 'boom',
    label: { sl: 'Razcvet', en: 'Boom' },
    color: '#14875B',
    angle: -90,
    stocksEffect: { sl: 'Delnice & ETF: +15 do +30 %', en: 'Stocks & ETF: +15% to +30%' },
    dealsEffect: { sl: 'Visoke cene nepremičnin, odlični kupci na Trgu', en: 'Peak real estate prices, strong Market buyers' },
    strategy: {
      sl: 'Unovči precenjene špekulativne delnice ali prodaj nepremičnino za visok lastniški kapital. Ne preplačuj novih poslov.',
      en: 'Take profits on overheated stocks or sell property to harvest equity. Avoid overpaying for new deals.',
    },
  },
  {
    id: 'normal',
    label: { sl: 'Normala', en: 'Normal' },
    color: '#2B63C9',
    angle: -18,
    stocksEffect: { sl: 'Indeksni sklad: ~7 % stabilna rast', en: 'Index Fund: ~7% steady growth' },
    dealsEffect: { sl: 'Poštene cene in zanesljive najemnine', en: 'Fair pricing and reliable rental cash flows' },
    strategy: {
      sl: 'Gradnja temeljev: išči priložnosti z visokim Cash-on-Cash donosom, redno vlagaj v ETF in odplačaj kreditno kartico.',
      en: 'Build your engine: seek high Cash-on-Cash deals, steadily fund your index ETF, and clear card debt.',
    },
  },
  {
    id: 'warning',
    label: { sl: 'Opozorilo', en: 'Warning' },
    color: '#E8700E',
    angle: 54,
    stocksEffect: { sl: 'Nihanja naraščajo — 1 krog pred Zlomom!', en: 'Volatility rises — 1 round before Crash!' },
    dealsEffect: { sl: 'Čas za previdnost pred zadolževanjem', en: 'Caution before taking new leverage' },
    strategy: {
      sl: 'KLJUČNI TRENUTEK: Zmanjšaj drage dolgove, zadrži gotovino za priložnosti in prihrani Karma kartico za zaščito.',
      en: 'KEY MOMENT: Trim expensive debt, build dry-powder cash, and hold a Karma card for shock protection.',
    },
  },
  {
    id: 'crash',
    label: { sl: 'Zlom', en: 'Crash' },
    color: '#D93D26',
    angle: 126,
    stocksEffect: { sl: 'Delnice & ETF: −25 do −45 % (razprodaja)', en: 'Stocks & ETF: −25% to −45% (on sale)' },
    dealsEffect: { sl: 'Znižani pologi, a obvezni stroški ostajajo', en: 'Discounted deals while fixed expenses persist' },
    strategy: {
      sl: 'Ne prodajaj v paniki! Če imaš gotovino iz faze Opozorilo, kupuj podcenjene delnice (ON2U, DIVX) in ugodne nepremičnine.',
      en: 'Never panic-sell! Deploy cash saved during Warning to buy discounted shares (ON2U, DIVX) and rentals.',
    },
  },
  {
    id: 'recovery',
    label: { sl: 'Okrevanje', en: 'Recovery' },
    color: '#C8900A',
    angle: 198,
    stocksEffect: { sl: 'Trgi se pobirajo: +10 do +20 %', en: 'Markets rebound: +10% to +20%' },
    dealsEffect: { sl: 'Vrednosti sredstev in optimizem rasteta', en: 'Asset values and business demand climb' },
    strategy: {
      sl: 'Obdrži sredstva, kupljena v Zlomu, in ponovno vlagaj njihov pasivni tok — to je najhitrejša odskočna deska za beg.',
      en: 'Hold Crash-bought assets and compound their cash flow — this is the fastest springboard to escape.',
    },
  },
];

interface EconomyClockWidgetProps {
  phase: EconomyPhase;
  onSelectPhase: (p: EconomyPhase) => void;
  lang: Lang;
}

/**
 * Tactile 5-sector Interactive Economy Clock from RATESCAPE v2.
 */
export const EconomyClockWidget: React.FC<EconomyClockWidgetProps> = ({
  phase,
  onSelectPhase,
  lang,
}) => {
  const activeIdx = Math.max(0, ECONOMY_PHASES.findIndex((p) => p.id === phase));
  const active = ECONOMY_PHASES[activeIdx];
  const rad = (active.angle * Math.PI) / 180;
  const handX = 128 + Math.cos(rad) * 60;
  const handY = 128 + Math.sin(rad) * 60;

  const handleNextPhase = () => {
    const next = ECONOMY_PHASES[(activeIdx + 1) % ECONOMY_PHASES.length];
    onSelectPhase(next.id);
  };

  return (
    <div className="grid gap-7 lg:grid-cols-[276px_1fr] lg:items-center">
      <div className="flex flex-col items-center">
        <svg
          width="256"
          height="256"
          viewBox="0 0 256 256"
          className="select-none"
          role="group"
          aria-label={lang === 'sl' ? 'Gospodarska ura RATESCAPE' : 'RATESCAPE Economy Clock'}
        >
          {/* Outer tactile dial frame */}
          <circle
            cx="128"
            cy="128"
            r="116"
            fill="currentColor"
            className="text-[#F4EFE4] dark:text-[#0E1311]"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="128"
            cy="128"
            r="98"
            fill="none"
            stroke="currentColor"
            className="text-[#DDD2BC] dark:text-[#2B3631]"
            strokeWidth="2"
            strokeDasharray="4 5"
          />
          <circle
            cx="128"
            cy="128"
            r="72"
            fill="currentColor"
            className="text-[#FFFDF8] dark:text-[#161D1A]"
            stroke={active.color}
            strokeOpacity="0.35"
            strokeWidth="2.5"
          />

          {/* Directional spokes */}
          {ECONOMY_PHASES.map((item) => {
            const a = (item.angle * Math.PI) / 180;
            return (
              <line
                key={`spoke-${item.id}`}
                x1="128"
                y1="128"
                x2={128 + Math.cos(a) * 82}
                y2={128 + Math.sin(a) * 82}
                stroke={item.color}
                strokeOpacity={item.id === phase ? 0.35 : 0.1}
                strokeWidth="2"
              />
            );
          })}

          {/* Clock hand */}
          <line
            x1="128"
            y1="128"
            x2={handX}
            y2={handY}
            stroke={active.color}
            strokeWidth="5.5"
            strokeLinecap="round"
            className="transition-all duration-300"
          />
          <circle cx="128" cy="128" r="10" fill={active.color} />
          <circle cx="128" cy="128" r="4" fill="#FFFDF8" />

          {/* 5 clickable phase medallions */}
          {ECONOMY_PHASES.map((item, idx) => {
            const a = (item.angle * Math.PI) / 180;
            const cx = 128 + Math.cos(a) * 98;
            const cy = 128 + Math.sin(a) * 98;
            const isSelected = item.id === phase;
            return (
              <g
                key={item.id}
                onClick={() => onSelectPhase(item.id)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <circle cx={cx} cy={cy} r="22" fill={item.color} fillOpacity="0.18" />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 17 : 13.5}
                  fill={isSelected ? item.color : '#FFFDF8'}
                  stroke={item.color}
                  strokeWidth={isSelected ? 3 : 2.4}
                  className="transition-all duration-200 dark:fill-[#161D1A]"
                  style={isSelected ? { fill: item.color } : undefined}
                />
                <text
                  x={cx}
                  y={cy + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill={isSelected ? '#FFFFFF' : item.color}
                >
                  {idx + 1}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Step controller + phase selector */}
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {ECONOMY_PHASES.map((item) => {
            const isSelected = item.id === phase;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPhase(item.id)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'border-transparent text-white shadow-xs'
                    : 'border-[#DDD2BC] bg-[#FFFDF8] text-[#454C47] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:bg-[#161D1A] dark:text-[#C8D0CB] dark:hover:bg-[#1E2723]'
                }`}
                style={isSelected ? { backgroundColor: item.color } : undefined}
              >
                {item.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Phase tactical briefing */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block h-3.5 w-3.5 rounded-sm"
              style={{ backgroundColor: active.color }}
              aria-hidden="true"
            />
            <h4 className="font-display text-2xl font-bold text-[#161A17] dark:text-[#F2EFE7]">
              {active.label[lang]}
            </h4>
            <span className="text-xs font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
              · {lang === 'sl' ? `Faza ${activeIdx + 1} / 5` : `Phase ${activeIdx + 1} / 5`}
            </span>
          </div>

          <button
            type="button"
            onClick={handleNextPhase}
            className="inline-flex items-center gap-1 rounded-lg border border-[#DDD2BC] bg-[#FFFDF8] px-3 py-1.5 text-xs font-semibold text-[#161A17] transition-colors hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:bg-[#161D1A] dark:text-[#F2EFE7] dark:hover:bg-[#1E2723]"
          >
            {lang === 'sl' ? 'Naslednja faza' : 'Next phase'}
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <dl className="grid gap-3 sm:grid-cols-2">
          <div className="surface-inset rounded-xl p-3.5">
            <dt className="text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
              {lang === 'sl' ? 'Vpliv na borzo' : 'Market impact'}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#161A17] dark:text-[#F2EFE7]">
              {active.stocksEffect[lang]}
            </dd>
          </div>
          <div className="surface-inset rounded-xl p-3.5">
            <dt className="text-[11px] font-bold uppercase tracking-wider text-[#5B625D] dark:text-[#A2ACA6]">
              {lang === 'sl' ? 'Priložnosti na plošči' : 'Board deals'}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#161A17] dark:text-[#F2EFE7]">
              {active.dealsEffect[lang]}
            </dd>
          </div>
        </dl>

        <div
          className="rounded-xl border p-4"
          style={{
            borderColor: `${active.color}55`,
            backgroundColor: `${active.color}10`,
          }}
        >
          <div
            className="text-[11px] font-bold uppercase tracking-wider"
            style={{ color: active.color }}
          >
            {lang === 'sl' ? 'Zmagovalna strategija v tej fazi' : 'Winning strategy in this phase'}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-[#161A17] dark:text-[#E6EBE8]">
            {active.strategy[lang]}
          </p>
        </div>
      </div>
    </div>
  );
};
