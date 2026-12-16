import React, { useEffect, useRef } from 'react';

interface CelebrationBurstProps {
  triggerKey: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  shape: 'coin' | 'rect' | 'spark';
  alpha: number;
}

const COLORS = ['#16A066', '#E8700E', '#F1BA3C', '#3DCB8F', '#FFD34D', '#2B63C9'];

/**
 * Tactile zero-dependency canvas celebration burst (golden CashCoins & emerald confetti).
 * Respects prefers-reduced-motion automatically.
 */
export const CelebrationBurst: React.FC<CelebrationBurstProps> = ({ triggerKey }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (triggerKey <= 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    const originX = width * 0.5;
    const originY = height * 0.26;
    const particles: Particle[] = Array.from({ length: 64 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 64 + (Math.random() - 0.5) * 0.35;
      const speed = 4.2 + Math.random() * 7.5;
      return {
        x: originX + (Math.random() - 0.5) * 60,
        y: originY + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.6,
        size: 5 + Math.random() * 5,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        color: COLORS[i % COLORS.length],
        shape: i % 3 === 0 ? 'coin' : i % 3 === 1 ? 'rect' : 'spark',
        alpha: 1,
      };
    });

    let rafId = 0;
    const start = performance.now();

    const frame = (now: number) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, width, height);

      let alive = 0;
      for (const p of particles) {
        p.vy += 0.22;
        p.vx *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        if (elapsed > 1100) {
          p.alpha = Math.max(0, p.alpha - 0.025);
        }
        if (p.alpha <= 0.01 || p.y > height + 40) continue;
        alive++;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'coin') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#FFFDF8';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        } else if (p.shape === 'rect') {
          ctx.fillRect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.7);
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 0.7);
          ctx.lineTo(p.size * 0.22, -p.size * 0.22);
          ctx.lineTo(p.size * 0.7, 0);
          ctx.lineTo(p.size * 0.22, p.size * 0.22);
          ctx.lineTo(0, p.size * 0.7);
          ctx.lineTo(-p.size * 0.22, p.size * 0.22);
          ctx.lineTo(-p.size * 0.7, 0);
          ctx.lineTo(-p.size * 0.22, -p.size * 0.22);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      if (alive > 0 && elapsed < 2600) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [triggerKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70]"
    />
  );
};
