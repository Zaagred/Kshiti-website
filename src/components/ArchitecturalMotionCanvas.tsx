import React, { useEffect, useRef } from 'react';

interface ArchitecturalMotionCanvasProps {
  className?: string;
  density?: 'subtle' | 'rich';
  interactive?: boolean;
}

export const ArchitecturalMotionCanvas: React.FC<ArchitecturalMotionCanvasProps> = ({
  className = '',
  density = 'rich',
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false });
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    // Subtle luminous sage and gold particles against deep forest green
    const particleCount = density === 'rich' ? 22 : 12;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      speedX: (Math.random() - 0.5) * 0.00035,
      speedY: -0.00025 - Math.random() * 0.0004,
      size: 1.4 + Math.random() * 2.2,
      opacity: 0.14 + Math.random() * 0.35,
      hue: i % 3 === 0 ? '#f9bf29' : i % 3 === 1 ? '#a7c4b8' : '#eff2f1',
    }));

    const ribbons = [
      {
        baseY: 0.32,
        amplitude: 40,
        freq: 0.0018,
        phase: 0,
        colorStart: 'rgba(255, 255, 255, 0.06)',
        colorMid: 'rgba(167, 196, 184, 0.05)',
        colorEnd: 'rgba(249, 191, 41, 0.01)',
        stroke: 'rgba(255, 255, 255, 0.14)',
        lineWidth: 1.25,
      },
      {
        baseY: 0.55,
        amplitude: 52,
        freq: 0.0014,
        phase: 2.1,
        colorStart: 'rgba(249, 191, 41, 0.06)',
        colorMid: 'rgba(255, 255, 255, 0.04)',
        colorEnd: 'rgba(59, 93, 80, 0.01)',
        stroke: 'rgba(249, 191, 41, 0.22)',
        lineWidth: 1.1,
      },
      {
        baseY: 0.78,
        amplitude: 44,
        freq: 0.0019,
        phase: 4.0,
        colorStart: 'rgba(239, 242, 241, 0.05)',
        colorMid: 'rgba(167, 196, 184, 0.03)',
        colorEnd: 'rgba(255, 255, 255, 0.0)',
        stroke: 'rgba(255, 255, 255, 0.12)',
        lineWidth: 1.0,
      },
    ];

    let time = 0;

    const render = () => {
      if (!isVisibleRef.current) {
        animFrameRef.current = requestAnimationFrame(render);
        return;
      }

      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, width, height);
      time += prefersReducedMotion ? 0.0001 : 0.0011;

      // Flowing contour ribbons
      ribbons.forEach((ribbon, rIdx) => {
        ctx.save();
        const baseY = height * ribbon.baseY;
        const step = 10;
        const points: { x: number; y: number }[] = [];

        for (let x = 0; x <= width + step; x += step) {
          const wavePhase = time * (1 + rIdx * 0.2) + ribbon.phase;
          const harmonic1 = Math.sin(x * ribbon.freq + wavePhase) * ribbon.amplitude;
          const harmonic2 = Math.cos(x * ribbon.freq * 1.8 - wavePhase * 0.8) * (ribbon.amplitude * 0.35);

          let pointerOffset = 0;
          if (mouse.active) {
            const dx = x - mouse.x;
            const dy = baseY + harmonic1 - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const radius = 220;
            if (dist < radius) {
              const force = 1 - dist / radius;
              pointerOffset = Math.sin(force * Math.PI) * 24;
            }
          }

          points.push({
            x,
            y: baseY + harmonic1 + harmonic2 + pointerOffset,
          });
        }

        if (points.length > 0) {
          const gradient = ctx.createLinearGradient(0, baseY - 60, width, baseY + 180);
          gradient.addColorStop(0, ribbon.colorStart);
          gradient.addColorStop(0.5, ribbon.colorMid);
          gradient.addColorStop(1, ribbon.colorEnd);

          ctx.beginPath();
          ctx.moveTo(points[0].x, points[0].y);
          for (let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i].x, points[i].y);
          }
          ctx.lineTo(width, height);
          ctx.lineTo(0, height);
          ctx.closePath();
          ctx.fillStyle = gradient;
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(points[0].x, points[0].y);
          for (let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i].x, points[i].y);
          }
          ctx.strokeStyle = ribbon.stroke;
          ctx.lineWidth = ribbon.lineWidth;
          ctx.stroke();
        }
        ctx.restore();
      });

      // Ambient particles
      particles.forEach((p) => {
        if (!prefersReducedMotion) {
          p.y += p.speedY;
          p.x += p.speedX;
          if (p.y < 0) p.y = 1;
          if (p.x < 0) p.x = 1;
          if (p.x > 1) p.x = 0;
        }

        const px = p.x * width;
        const py = p.y * height;

        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.hue;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
        ctx.restore();
      });

      if (mouse.active && interactive) {
        ctx.save();
        const radialGlow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 180);
        radialGlow.addColorStop(0, 'rgba(249, 191, 41, 0.10)');
        radialGlow.addColorStop(0.5, 'rgba(255, 255, 255, 0.04)');
        radialGlow.addColorStop(1, 'rgba(59, 93, 80, 0)');
        ctx.fillStyle = radialGlow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 180, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    const handlePointerMove = (e: PointerEvent) => {
      if (!canvas || !interactive) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.targetX = e.clientX - rect.left;
      mouseRef.current.targetY = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handlePointerLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
    };

    const targetEl = canvas.parentElement || canvas;
    targetEl.addEventListener('pointermove', handlePointerMove as EventListener, { passive: true });
    targetEl.addEventListener('pointerleave', handlePointerLeave as EventListener, { passive: true });

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
      targetEl.removeEventListener('pointermove', handlePointerMove as EventListener);
      targetEl.removeEventListener('pointerleave', handlePointerLeave as EventListener);
      observer.disconnect();
    };
  }, [density, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className={`block w-full h-full pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
};
