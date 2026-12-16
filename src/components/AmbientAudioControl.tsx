import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Music, Pause, Play, Timer, Volume2, VolumeX } from 'lucide-react';
import { AMBIENT_PRESETS, type AmbientPresetId } from '../data/ambientMusic';
import type { Lang } from '../data/knowledgeAlbum';

interface AmbientAudioControlProps {
  lang: Lang;
  playing: boolean;
  volume: number;
  preset: AmbientPresetId;
  onTogglePlay: () => void;
  onChangeVolume: (v: number) => void;
  onChangePreset: (id: AmbientPresetId) => void;
}

/**
 * Calm Meditative Background Music + optional 25-min Focus Study Timer popover.
 */
export const AmbientAudioControl: React.FC<AmbientAudioControlProps> = ({
  lang,
  playing,
  volume,
  preset,
  onTogglePlay,
  onChangeVolume,
  onChangePreset,
}) => {
  const sl = lang === 'sl';
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  // Optional gentle 25-min study focus timer inside audio panel
  const [focusSec, setFocusSec] = useState(25 * 60);
  const [focusRunning, setFocusRunning] = useState(false);

  useEffect(() => {
    if (!focusRunning) return;
    const id = window.setInterval(() => {
      setFocusSec((prev) => {
        if (prev <= 1) {
          setFocusRunning(false);
          return 25 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [focusRunning]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const mins = String(Math.floor(focusSec / 60)).padStart(2, '0');
  const secs = String(focusSec % 60).padStart(2, '0');

  return (
    <div ref={wrapRef} className="relative">
      <div className="inline-flex items-center overflow-hidden rounded-xl border border-[#DDD2BC] bg-[#FFFDF8] dark:border-[#2B3631] dark:bg-[#161D1A]">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-pressed={playing}
          title={
            playing
              ? sl
                ? 'Ustavi meditativno glasbo'
                : 'Pause meditative music'
              : sl
                ? 'Predvajaj mirno glasbo v ozadju'
                : 'Play calm meditative music'
          }
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold whitespace-nowrap transition-colors ${
            playing
              ? 'bg-[#14875B]/12 text-[#0E6644] dark:bg-[#3DCB8F]/15 dark:text-[#7CE5B5]'
              : 'text-[#4B534E] hover:bg-[#EDE5D4] dark:text-[#B4BEB8] dark:hover:bg-[#1E2723]'
          }`}
        >
          {playing ? (
            <span className="inline-flex h-3.5 items-end gap-[2px]" aria-hidden="true">
              <span className="ambient-bar h-3 w-[2.5px] rounded-full bg-current" style={{ animationDelay: '0ms' }} />
              <span className="ambient-bar h-3.5 w-[2.5px] rounded-full bg-current" style={{ animationDelay: '220ms' }} />
              <span className="ambient-bar h-2.5 w-[2.5px] rounded-full bg-current" style={{ animationDelay: '440ms' }} />
            </span>
          ) : (
            <Music className="h-3.5 w-3.5" />
          )}
          <span>{playing ? (sl ? 'Glasba' : 'Ambient') : sl ? 'Glasba' : 'Music'}</span>
        </button>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={sl ? 'Nastavitve meditativne glasbe' : 'Ambient music settings'}
          className="border-l border-[#DDD2BC] px-1.5 py-1 text-[#5B625D] hover:bg-[#EDE5D4] hover:text-[#161A17] dark:border-[#2B3631] dark:text-[#A2ACA6] dark:hover:bg-[#1E2723] dark:hover:text-[#F2EFE7]"
        >
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {open && (
        <div
          className="surface-card absolute right-0 z-50 mt-2 w-72 rounded-2xl p-4 shadow-2xl"
          role="dialog"
          aria-label={sl ? 'Meditativna zvočna kulisa' : 'Meditative soundscape'}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-display text-sm font-bold text-[#161A17] dark:text-[#F2EFE7]">
                {sl ? 'Mirna glasba za fokus' : 'Calm Focus Soundscape'}
              </div>
              <div className="text-[11px] text-[#5B625D] dark:text-[#A2ACA6]">
                {sl ? 'Nežni akordi in pojoče posode' : 'Warm pads & singing bowls'}
              </div>
            </div>
            <button
              type="button"
              onClick={onTogglePlay}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-xl text-white transition-colors ${
                playing
                  ? 'bg-[#14875B] hover:bg-[#0F6E49]'
                  : 'bg-[#161A17] hover:bg-[#2C332E] dark:bg-[#F2EFE7] dark:text-[#0E1311]'
              }`}
              aria-label={playing ? (sl ? 'Ustavi' : 'Pause') : sl ? 'Predvajaj' : 'Play'}
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
            </button>
          </div>

          {/* 3 Curated Meditative Soundscapes */}
          <div className="mt-3 space-y-1.5">
            {AMBIENT_PRESETS.map((item) => {
              const active = preset === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangePreset(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition-colors ${
                    active
                      ? 'border-[#14875B] bg-[#14875B]/10 text-[#0E6644] dark:border-[#3DCB8F] dark:bg-[#3DCB8F]/15 dark:text-[#9BE8C5]'
                      : 'border-[#DDD2BC] bg-[#F4EFE4]/60 text-[#161A17] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:bg-[#0E1311] dark:text-[#F2EFE7] dark:hover:bg-[#1E2723]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold">{item.label[lang]}</div>
                    <div className="text-[11px] opacity-75">{item.subtitle[lang]}</div>
                  </div>
                  {active && (
                    <span className="text-[11px] font-bold">
                      {sl ? 'Izbrano' : 'Active'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Smooth Volume Slider */}
          <div className="mt-3.5 border-t border-[#DDD2BC] pt-3 dark:border-[#2B3631]">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#5B625D] dark:text-[#A2ACA6]">
              <span className="inline-flex items-center gap-1">
                {volume <= 0.03 ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                {sl ? 'Glasnost' : 'Volume'}
              </span>
              <span className="tabular-nums">{Math.round((volume / 0.85) * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.02}
              max={0.85}
              step={0.02}
              value={volume}
              onChange={(e) => onChangeVolume(Number(e.target.value))}
              aria-label={sl ? 'Glasnost glasbe' : 'Music volume'}
              className="mt-2 w-full"
            />
          </div>

          {/* Gentle 25-Min Study Focus Timer */}
          <div className="mt-3 flex items-center justify-between rounded-xl bg-[#F4EFE4] px-3 py-2 dark:bg-[#0E1311]">
            <div className="flex items-center gap-1.5">
              <Timer className="h-3.5 w-3.5 text-[#E8700E] dark:text-[#FF9A3D]" />
              <span className="text-[11px] font-bold text-[#4B534E] dark:text-[#B4BEB8]">
                {sl ? 'Fokus učenje' : 'Study Timer'}
              </span>
              <span className="font-mono text-xs font-bold tabular-nums text-[#161A17] dark:text-[#F2EFE7]">
                {mins}:{secs}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setFocusRunning((r) => !r)}
              className="rounded-lg border border-[#DDD2BC] bg-[#FFFDF8] px-2.5 py-1 text-[11px] font-bold text-[#161A17] hover:bg-[#EDE5D4] dark:border-[#2B3631] dark:bg-[#161D1A] dark:text-[#F2EFE7]"
            >
              {focusRunning ? (sl ? 'Pavza' : 'Pause') : sl ? 'Začni' : 'Start'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
