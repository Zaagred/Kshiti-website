import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle, ShieldCheck, Droplets, Sparkles } from 'lucide-react';
import { AbstractWaveBackground } from './AbstractWaveBackground';
import { ArchitecturalMotionCanvas } from './ArchitecturalMotionCanvas';
import { getWhatsAppUrl } from '../data/businessConfig';

interface HeroSectionProps {
  onExploreCatalogue: () => void;
  onOpenEnquiryModal: () => void;
  onSelectProductById: (productId: string) => void;
  onExploreMotionStudio?: () => void;
}

interface HeroHighlight {
  id: string;
  productId: string;
  title: string;
  tagline: string;
  image: string;
  specs: string;
  proofBadge: string;
}

const HIGHLIGHTS: HeroHighlight[] = [
  {
    id: 'fluted',
    productId: 'wpc-louver-fluted-teak',
    title: 'Architectural WPC Fluted Louvers',
    tagline: 'Deep 3D timber ribs for luxury TV backdrops & feature walls',
    image: '/assets/images/product_fluted_wall_louvers_1791543325787.jpg',
    specs: '22mm Depth · Class B1 Fire Retardant · Teak & Charcoal Finishes',
    proofBadge: '100% Termite Proof',
  },
  {
    id: 'marble',
    productId: 'pvc-marble-sheet-calacatta-gold',
    title: 'UV High-Gloss PVC Marble Sheets',
    tagline: 'Mirrored Italian Calacatta stone look at 1/10th the weight',
    image: '/assets/images/product_pvc_marble_sheet_1791543338319.jpg',
    specs: '3mm Rigid Sheet · 8x4 Standard Size · Mirror UV Gloss',
    proofBadge: 'Zero Seepage',
  },
  {
    id: 'flooring',
    productId: 'spc-rigid-core-flooring-oak',
    title: 'Waterproof SPC Rigid Core Flooring',
    tagline: 'Stone composite interlocking planks with IXPE acoustic backing',
    image: '/assets/images/product_spc_flooring_planks_1791543351612.jpg',
    specs: '5mm Click-Lock · Glueless DIY System · Natural Oak Grain',
    proofBadge: 'Submersion Proof',
  },
  {
    id: 'doors',
    productId: 'wpc-solid-door-shutter-carved',
    title: 'Solid Extruded WPC Doors & Chaukats',
    tagline: 'Never warps, swells, or jams during Coorg rainy seasons',
    image: '/assets/images/gallery_coorg_resort_interior_1791543365035.jpg',
    specs: '30mm & 35mm Solid Core · Heavy Chaukat Frames · Washable',
    proofBadge: 'Weather Immune',
  },
  {
    id: 'lounge',
    productId: 'wpc-solid-sheet-high-density',
    title: 'High-Density WPC Boards & Carcasses',
    tagline: 'Direct marine plywood replacement for modular kitchens',
    image: '/assets/images/hero_interior_wpc_lounge_1791543311340.jpg',
    specs: '0.65 g/cm³ High Density · CNC Routable · PU Paintable',
    proofBadge: 'Borer Immune',
  },
];

const AUTO_ROTATE_MS = 6000;

/**
 * Keyframes live here so the component works without editing tailwind.config.
 * Everything animated is wrapped in `prefers-reduced-motion: no-preference`.
 */
const HERO_STYLES = `
@media (prefers-reduced-motion: no-preference) {
  @keyframes hero-float-a {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    50%      { transform: translate3d(40px, 30px, 0) scale(1.08); }
  }
  @keyframes hero-float-b {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    50%      { transform: translate3d(-50px, 20px, 0) scale(1.12); }
  }
  @keyframes hero-float-c {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    50%      { transform: translate3d(30px, -40px, 0) scale(1.06); }
  }
  @keyframes hero-card-in {
    from { opacity: 0; transform: translateY(8px) scale(0.985); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes hero-progress {
    from { transform: scaleX(0); }
    to   { transform: scaleX(1); }
  }
  .hero-float-a { animation: hero-float-a 16s ease-in-out infinite; }
  .hero-float-b { animation: hero-float-b 20s ease-in-out infinite; }
  .hero-float-c { animation: hero-float-c 24s ease-in-out infinite; }
  .hero-card-in { animation: hero-card-in 500ms cubic-bezier(0.22, 1, 0.36, 1) both; }
  .hero-progress { animation: hero-progress var(--hero-rotate-ms, 6000ms) linear forwards; }
  .hero-parallax { transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1); }
}
`;

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCatalogue,
  onOpenEnquiryModal,
  onSelectProductById,
  onExploreMotionStudio,
}) => {
  const [activeHighlightIndex, setActiveHighlightIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const currentHighlight = HIGHLIGHTS[activeHighlightIndex];

  // Respect the OS-level reduced-motion setting for auto-rotation.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Auto-rotate highlights. Restarts whenever the active index changes,
  // so clicking a dot also resets the timer.
  useEffect(() => {
    if (isPaused || reducedMotion) return;
    const timer = window.setTimeout(() => {
      setActiveHighlightIndex((i) => (i + 1) % HIGHLIGHTS.length);
    }, AUTO_ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [activeHighlightIndex, isPaused, reducedMotion]);

  // Soft pointer parallax: writes CSS variables only, no React re-renders.
  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (reducedMotion || e.pointerType === 'touch') return;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty('--px', x.toFixed(3));
      el.style.setProperty('--py', y.toFixed(3));
    },
    [reducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  }, []);

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          '--px': 0,
          '--py': 0,
          '--hero-rotate-ms': `${AUTO_ROTATE_MS}ms`,
        } as React.CSSProperties
      }
      className="relative isolate overflow-hidden min-h-[calc(100vh-5rem)] flex flex-col justify-center py-12 lg:py-16 bg-gradient-to-br from-white via-orange-50/60 to-rose-50/50"
    >
      <style>{HERO_STYLES}</style>

      {/* ---------- Layer 0: abstract color field (sits BEHIND everything) ---------- */}
      <div className="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
        {/* Each orb is wrapped: the wrapper handles parallax, the inner handles float. */}
        <div
          className="hero-parallax absolute -top-32 -left-32"
          style={{ transform: 'translate3d(calc(var(--px) * -40px), calc(var(--py) * -40px), 0)' }}
        >
          <div className="hero-float-a w-[26rem] h-[26rem] rounded-full bg-gradient-to-br from-rose-400/40 via-orange-300/30 to-transparent blur-3xl" />
        </div>

        <div
          className="hero-parallax absolute top-1/3 left-1/4"
          style={{ transform: 'translate3d(calc(var(--px) * 60px), calc(var(--py) * 50px), 0)' }}
        >
          <div className="hero-float-b w-80 h-80 rounded-full bg-gradient-to-tr from-amber-300/40 via-orange-400/25 to-transparent blur-3xl" />
        </div>

        <div
          className="hero-parallax absolute -bottom-24 right-1/4"
          style={{ transform: 'translate3d(calc(var(--px) * -70px), calc(var(--py) * -30px), 0)' }}
        >
          <div className="hero-float-c w-[28rem] h-[28rem] rounded-full bg-gradient-to-tl from-red-400/35 via-rose-300/25 to-transparent blur-3xl" />
        </div>

        {/* Dot grid, faded toward the edges so it reads as texture, not a pattern */}
        <div
          className="absolute inset-0 opacity-40 [background-image:radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        />

        {/* Dynamic Architectural Motion Graphics Canvas: 60fps flowing curves & interactive caustics */}
        <div className="absolute inset-0 w-full h-full opacity-60">
          <ArchitecturalMotionCanvas density="rich" interactive={true} />
        </div>

        {/* Flowing waves on the right */}
        <div className="absolute top-0 right-0 bottom-0 w-full lg:w-[60%]">
          <AbstractWaveBackground className="w-full h-full opacity-70 lg:opacity-100" />
        </div>

        {/* Light veil: this is the "translucent" layer. It sits ABOVE the orbs and
            waves and blurs them slightly, which is what actually produces frosted glass. */}
        <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]" />
      </div>

      {/* ---------- Layer 1: content ---------- */}
      <div className="relative z-10 w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-center">
          {/* Left column: typography and actions */}
          <div className="lg:col-span-7 2xl:col-span-7 max-w-2xl xl:max-w-3xl">

            <h1 className="text-5xl sm:text-6xl lg:text-7xl 2xl:text-[5rem] font-extrabold tracking-tight text-slate-900 leading-[1.08] mb-6 font-display text-balance">
              <span className="text-orange-600">
                Transform Your Space.
              </span>
              <span className="block text-slate-900 mt-1 sm:mt-2">Elevate Your Interiors.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
              Explore premium WPC, PVC and interior materials engineered for modern homes,
              commercial spaces, resorts, and architectural projects across Karnataka.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                type="button"
                onClick={onExploreCatalogue}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-red-600 to-orange-500 rounded-full shadow-md shadow-orange-500/20 hover:shadow-lg hover:shadow-orange-500/30 hover:from-red-700 hover:to-orange-600 transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              >
                Explore catalogue
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {onExploreMotionStudio && (
                <button
                  type="button"
                  onClick={onExploreMotionStudio}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold tracking-wide text-slate-800 bg-white/70 backdrop-blur-md border border-orange-300 rounded-full hover:bg-orange-50/90 transition-all shadow-xs active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                >
                  <Sparkles className="w-4 h-4 text-orange-500" />
                  <span>Interactive 3D Studio</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenEnquiryModal}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold tracking-wide text-slate-800 bg-white/60 backdrop-blur-md border-2 border-orange-500 rounded-full hover:bg-orange-50/80 transition-colors active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              >
                Enquire now
              </button>

              <a
                href={getWhatsAppUrl(currentHighlight.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 transition-colors rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                title="Direct WhatsApp chat"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>WhatsApp quote</span>
              </a>
            </div>

            {/* Highlight selector with auto-rotate progress */}
            <div
              className="flex items-center gap-2.5 pt-2"
              role="group"
              aria-label="Featured highlights"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
            >
              <span className="text-xs font-medium text-slate-400 mr-2">Featured:</span>
              {HIGHLIGHTS.map((h, idx) => {
                const isActive = activeHighlightIndex === idx;
                return (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setActiveHighlightIndex(idx)}
                    aria-label={`View highlight: ${h.title}`}
                    aria-current={isActive}
                    title={h.title}
                    className={`relative overflow-hidden h-3 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 ${
                      isActive ? 'w-10 bg-slate-300/80' : 'w-3 bg-slate-300 hover:bg-slate-400'
                    }`}
                  >
                    {isActive && (
                      <span
                        // `key` restarts the progress animation on every slide change or un-pause
                        key={`${activeHighlightIndex}-${isPaused}`}
                        className={`absolute inset-0 origin-left rounded-full bg-gradient-to-r from-red-600 to-orange-500 ${
                          isPaused || reducedMotion ? '' : 'hero-progress'
                        }`}
                        style={isPaused || reducedMotion ? undefined : { transform: 'scaleX(0)' }}
                      />
                    )}
                    {isActive && (isPaused || reducedMotion) && (
                      <span className="absolute inset-0 rounded-full bg-gradient-to-r from-red-600 to-orange-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Proof bar */}
            <ul className="mt-8 pt-6 border-t border-slate-200/70 grid grid-cols-1 sm:grid-cols-3 gap-4 text-slate-700">
              <li className="flex items-center gap-2 text-xs">
                <Droplets className="w-4 h-4 text-orange-600 shrink-0" aria-hidden="true" />
                <span className="font-medium">100% Moisture Proof</span>
              </li>
              <li className="flex items-center gap-2 text-xs">
                <ShieldCheck className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
                <span className="font-medium">Termite &amp; Borer Proof</span>
              </li>
              <li className="flex items-center gap-2 text-xs">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                <span className="font-medium">Zero Maintenance</span>
              </li>
            </ul>
          </div>

          {/* Right column: glass showcase card */}
          <div className="lg:col-span-5 2xl:col-span-5 relative">
            {/* Glow behind the card. The card's backdrop-blur picks this up. */}
            <div
              className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-orange-400/30 via-rose-400/20 to-amber-300/30 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div
              className="hero-parallax relative mx-auto max-w-md lg:max-w-none rounded-2xl bg-white/45 backdrop-blur-xl p-3.5 shadow-[0_25px_60px_rgba(234,88,12,0.16)] border border-white/70 ring-1 ring-orange-200/30"
              style={{ transform: 'translate3d(calc(var(--px) * 12px), calc(var(--py) * 12px), 0)' }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* `key` re-mounts this block so the entrance animation runs per slide */}
              <div key={currentHighlight.id} className="hero-card-in">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br from-orange-100 to-red-100 group">
                  <img
                    src={currentHighlight.image}
                    alt={currentHighlight.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                    onError={(e) => {
                      // Hide the broken image; the gradient background behind it shows instead.
                      e.currentTarget.style.display = 'none';
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute top-3 left-3 bg-white/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-bold text-slate-900 shadow-sm border border-white/60">
                    {currentHighlight.proofBadge}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-[11px] tracking-wide text-orange-300 font-semibold">
                      Featured interior material
                    </div>
                    <div className="text-base font-bold truncate">{currentHighlight.title}</div>
                  </div>
                </div>

                <div className="p-3">
                  <p className="text-xs text-slate-700 mb-2.5 line-clamp-2">
                    {currentHighlight.tagline}
                  </p>
                  <div className="text-[11px] font-mono text-slate-600 mb-3 bg-white/50 backdrop-blur-sm p-2 rounded border border-white/70">
                    {currentHighlight.specs}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/60">
                    <button
                      type="button"
                      onClick={() => onSelectProductById(currentHighlight.productId)}
                      className="text-xs font-semibold text-orange-700 hover:text-orange-800 inline-flex items-center gap-1 transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                    >
                      View specifications &rarr;
                    </button>

                    <a
                      href={getWhatsAppUrl(currentHighlight.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 bg-emerald-50/80 backdrop-blur-sm px-2.5 py-1.5 rounded hover:bg-emerald-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      Enquire now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};