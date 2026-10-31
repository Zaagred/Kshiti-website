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

    // Check prefers-reduced-motion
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

    // Track visibility via IntersectionObserver to save GPU/CPU cycles
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    // Particle nodes for floating architectural accents
    const particleCount = density === 'rich' ? 24 : 14;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      speedX: (Math.random() - 0.5) * 0.0004,
      speedY: -0.0003 - Math.random() * 0.0005,
      size: 1.5 + Math.random() * 2.5,
      opacity: 0.15 + Math.random() * 0.45,
      hue: i % 3 === 0 ? '#ea580c' : i % 3 === 1 ? '#f97316' : '#f59e0b',
    }));

    // Multi-ribbon configuration simulating architectural fluting & wave curves
    const ribbons = [
      {
        baseY: 0.28,
        amplitude: 45,
        freq: 0.0018,
        speed: 0.0008,
        phase: 0,
        colorStart: 'rgba(234, 88, 12, 0.28)',
        colorMid: 'rgba(249, 115, 22, 0.18)',
        colorEnd: 'rgba(244, 63, 94, 0.02)',
        stroke: 'rgba(234, 88, 12, 0.45)',
        lineWidth: 1.5,
      },
      {
        baseY: 0.45,
        amplitude: 60,
        freq: 0.0014,
        speed: 0.0006,
        phase: 2.1,
        colorStart: 'rgba(251, 146, 60, 0.24)',
        colorMid: 'rgba(245, 158, 11, 0.14)',
        colorEnd: 'rgba(225, 29, 72, 0.02)',
        stroke: 'rgba(251, 146, 60, 0.4)',
        lineWidth: 1.2,
      },
      {
        baseY: 0.65,
        amplitude: 50,
        freq: 0.002,
        speed: 0.0009,
        phase: 4.2,
        colorStart: 'rgba(239, 68, 68, 0.20)',
        colorMid: 'rgba(251, 113, 133, 0.12)',
        colorEnd: 'rgba(254, 205, 211, 0.01)',
        stroke: 'rgba(239, 68, 68, 0.35)',
        lineWidth: 1.0,
      },
      {
        baseY: 0.82,
        amplitude: 40,
        freq: 0.0016,
        speed: 0.0005,
        phase: 1.4,
        colorStart: 'rgba(245, 158, 11, 0.18)',
        colorMid: 'rgba(234, 88, 12, 0.10)',
        colorEnd: 'rgba(255, 237, 213, 0.01)',
        stroke: 'rgba(245, 158, 11, 0.3)',
        lineWidth: 1.0,
      },
    ];

    let time = 0;

    const render = () => {
      if (!isVisibleRef.current) {
        animFrameRef.current = requestAnimationFrame(render);
        return;
      }

      // Smooth mouse damping
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      time += prefersReducedMotion ? 0.0001 : 0.0012;

      // 1. Draw architectural isometric guideline grid
      const gridSpacing = 64;
      ctx.save();
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.15)';
      ctx.lineWidth = 0.75;
      ctx.setLineDash([2, 6]);

      for (let x = 0; x < width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y < height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Draw flowing wave ribbons
      ribbons.forEach((ribbon, rIdx) => {
        ctx.save();

        const baseY = height * ribbon.baseY;
        const step = 8;
        const points: { x: number; y: number }[] = [];

        for (let x = 0; x <= width + step; x += step) {
          const wavePhase = time * (1 + rIdx * 0.2) + ribbon.phase;
          const harmonic1 = Math.sin(x * ribbon.freq + wavePhase) * ribbon.amplitude;
          const harmonic2 = Math.cos(x * ribbon.freq * 1.8 - wavePhase * 0.8) * (ribbon.amplitude * 0.4);

          // Pointer interaction: displacement near cursor
          let pointerOffset = 0;
          if (mouse.active) {
            const dx = x - mouse.x;
            const dy = baseY + harmonic1 - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const radius = 220;
            if (dist < radius) {
              const force = (1 - dist / radius);
              pointerOffset = Math.sin(force * Math.PI) * 28;
            }
          }

          points.push({
            x,
            y: baseY + harmonic1 + harmonic2 + pointerOffset,
          });
        }

        // Fill region under wave with translucent architectural gradient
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

          // Wave crest edge stroke with subtle glow
          ctx.beginPath();
          ctx.moveTo(points[0].x, points[0].y);
          for (let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i].x, points[i].y);
          }
          ctx.strokeStyle = ribbon.stroke;
          ctx.lineWidth = ribbon.lineWidth;
          ctx.stroke();

          // Accent contour line offset for fluted 3D relief feel
          ctx.beginPath();
          ctx.moveTo(points[0].x, points[0].y + 12);
          for (let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i].x, points[i].y + 12);
          }
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }

        ctx.restore();
      });

      // 3. Draw floating luminous ambient particles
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
        ctx.shadowColor = p.hue;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.restore();
      });

      // 4. Subtle focal light glow following mouse
      if (mouse.active && interactive) {
        ctx.save();
        const radialGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          180
        );
        radialGlow.addColorStop(0, 'rgba(251, 146, 60, 0.12)');
        radialGlow.addColorStop(0.5, 'rgba(244, 63, 94, 0.05)');
        radialGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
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
