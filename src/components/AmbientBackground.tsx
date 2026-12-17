import { useEffect, useRef } from 'react';

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerGlowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: width * 0.5,
      y: height * 0.28,
      targetX: width * 0.5,
      targetY: height * 0.28,
      active: false,
    };

    interface DustMote {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      phase: number;
      warm: boolean;
    }

    const createMotes = (): DustMote[] => {
      const count = Math.min(42, Math.max(22, Math.floor((width * height) / 34000)));
      return Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.08 - Math.random() * 0.22,
        radius: 0.7 + Math.random() * 1.35,
        alpha: 0.14 + Math.random() * 0.32,
        phase: i * 0.7,
        warm: i % 4 === 0,
      }));
    };

    let motes = createMotes();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      motes = createMotes();
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    let tick = 0;

    const renderFrame = () => {
      tick += 0.012;

      // Smoothly interpolate pointer spotlight
      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      if (pointerGlowRef.current) {
        pointerGlowRef.current.style.transform = `translate3d(${pointer.x - 280}px, ${pointer.y - 280}px, 0)`;
        pointerGlowRef.current.style.opacity = pointer.active ? '1' : '0';
      }

      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains('dark');

      // Draw restrained floating cinema dust motes & subtle proximity links
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!prefersReduced) {
          m.x += m.vx + Math.sin(tick + m.phase) * 0.06;
          m.y += m.vy;

          if (m.y < -12) {
            m.y = height + 12;
            m.x = Math.random() * width;
          }
          if (m.x < -12) m.x = width + 12;
          if (m.x > width + 12) m.x = -12;
        }

        const pulse = 0.65 + 0.35 * Math.sin(tick * 1.4 + m.phase);
        const alpha = m.alpha * pulse * (isDark ? 1 : 0.7);

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        if (m.warm) {
          ctx.fillStyle = isDark
            ? `rgba(244, 63, 94, ${alpha * 0.85})`
            : `rgba(190, 18, 60, ${alpha * 0.55})`;
        } else {
          ctx.fillStyle = isDark
            ? `rgba(228, 228, 231, ${alpha * 0.75})`
            : `rgba(82, 82, 91, ${alpha * 0.45})`;
        }
        ctx.fill();
      }

      // Very faint silk connection threads only between close motes
      const maxDist = 115;
      ctx.lineWidth = 0.6;
      for (let i = 0; i < motes.length; i++) {
        for (let j = i + 1; j < motes.length; j++) {
          const dx = motes[i].x - motes[j].x;
          const dy = motes[i].y - motes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * (isDark ? 0.065 : 0.05);
            ctx.strokeStyle = isDark
              ? `rgba(244, 244, 245, ${lineAlpha})`
              : `rgba(24, 24, 27, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(motes[i].x, motes[i].y);
            ctx.lineTo(motes[j].x, motes[j].y);
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Slow-moving dark-cinema liquid light plumes */}
      <div className="animate-ambient-a absolute -top-44 left-1/2 -ml-[420px] h-[520px] w-[840px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(225,29,72,0.13)_0%,rgba(234,88,12,0.05)_42%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(225,29,72,0.20)_0%,rgba(234,88,12,0.08)_44%,transparent_72%)] blur-3xl" />

      <div className="animate-ambient-b absolute top-[32%] -right-48 h-[480px] w-[560px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(113,113,122,0.11)_0%,rgba(225,29,72,0.04)_48%,transparent_74%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(161,161,170,0.09)_0%,rgba(244,63,94,0.06)_48%,transparent_74%)] blur-3xl" />

      <div className="animate-ambient-c absolute -bottom-44 -left-36 h-[460px] w-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.08)_0%,rgba(190,18,60,0.04)_45%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.12)_0%,rgba(190,18,60,0.07)_45%,transparent_74%)] blur-3xl" />

      {/* Sweeping architectural studio light beam */}
      <div className="animate-beam-sweep absolute -top-20 left-1/4 h-[680px] w-[320px] bg-gradient-to-b from-rose-500/[0.06] via-zinc-400/[0.03] to-transparent dark:from-white/[0.045] dark:via-rose-500/[0.04] dark:to-transparent blur-3xl" />

      {/* Subtle architectural perspective dot grid with radial fade */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(24,24,27,0.09)_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.075)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_25%,transparent_100%)]" />

      {/* Subtle floating dust motes & fine silk constellation threads */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Smooth cursor-following ambient spotlight (desktop) */}
      <div
        ref={pointerGlowRef}
        className="absolute top-0 left-0 h-[560px] w-[560px] rounded-full opacity-0 transition-opacity duration-500 bg-[radial-gradient(circle_at_center,rgba(225,29,72,0.07)_0%,rgba(24,24,27,0.02)_40%,transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.10)_0%,rgba(255,255,255,0.03)_36%,transparent_68%)] blur-2xl will-change-transform"
      />
    </div>
  );
}
