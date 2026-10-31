import React, { useState, useRef } from 'react';
import {
  Layers,
  Sparkles,
  Droplets,
  ShieldAlert,
  Sun,
  Flame,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sliders,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

interface MaterialMotionStudioProps {
  onOpenEnquiryModal: (materialName?: string) => void;
  onSelectProductById: (productId: string) => void;
}

interface MaterialLayer {
  id: string;
  name: string;
  thickness: string;
  description: string;
  color: string;
  gradient: string;
  texturePattern: 'wood' | 'marble' | 'stone' | 'core' | 'backing';
}

interface MaterialSpecimen {
  id: string;
  productId: string;
  name: string;
  subtitle: string;
  category: string;
  density: string;
  fireRating: string;
  waterproof: string;
  layers: MaterialLayer[];
}

const SPECIMENS: MaterialSpecimen[] = [
  {
    id: 'wpc-louver',
    productId: 'wpc-louver-fluted-teak',
    name: 'Architectural WPC Fluted Louver',
    subtitle: 'Deep 3D acoustic timber ribbing engineered for damp resistance',
    category: 'Wall & Ceiling Cladding',
    density: '0.65 g/cm³ High Density',
    fireRating: 'Class B1 Flame Retardant',
    waterproof: '100% Moisture Proof',
    layers: [
      {
        id: 'l1',
        name: 'UV Anti-Fading Ceramic Lacquer',
        thickness: '0.2 mm',
        description: 'Hardened cross-linked polymer coating blocking solar discoloration and scratch abrasion.',
        color: 'from-amber-200/80 to-orange-300/60',
        gradient: 'bg-gradient-to-r from-amber-100/90 via-orange-100/80 to-amber-200/90',
        texturePattern: 'backing',
      },
      {
        id: 'l2',
        name: 'Architectural Teak Synchronised Foil',
        thickness: '0.4 mm',
        description: 'High-definition natural woodgrain texture with realistic tactile matte ridges.',
        color: 'from-amber-700 to-amber-900',
        gradient: 'bg-gradient-to-r from-amber-800 via-amber-700 to-amber-900',
        texturePattern: 'wood',
      },
      {
        id: 'l3',
        name: 'Extruded Wood-Plastic Composite Core',
        thickness: '20.0 mm',
        description: '60% reclaimed natural wood fiber fused with virgin thermoplastics and anti-borer resins.',
        color: 'from-stone-700 to-stone-800',
        gradient: 'bg-gradient-to-r from-stone-800 via-stone-700 to-stone-900',
        texturePattern: 'core',
      },
      {
        id: 'l4',
        name: 'Cellular Hollow Damp-Barrier Chamber',
        thickness: '1.4 mm',
        description: 'Internal acoustic chambers that trap sound waves and stop wall damp from transferring.',
        color: 'from-stone-600 to-stone-700',
        gradient: 'bg-gradient-to-r from-stone-700 via-stone-600 to-stone-800',
        texturePattern: 'backing',
      },
    ],
  },
  {
    id: 'pvc-marble',
    productId: 'pvc-marble-sheet-calacatta-gold',
    name: 'UV High-Gloss PVC Marble Sheet',
    subtitle: 'Mirrored Italian Calacatta stone aesthetics at 1/10th the weight',
    category: 'Surface Finishes & Feature Walls',
    density: '2.0 g/cm³ Composite',
    fireRating: 'Class B1 Flame Retardant',
    waterproof: 'Zero Seepage Impermeable',
    layers: [
      {
        id: 'm1',
        name: 'Diamond UV Cured Mirror Glaze',
        thickness: '0.3 mm',
        description: 'Ultra-reflective 92+ gloss units with nano-fluorocarbon stain and grease repellent.',
        color: 'from-white/95 to-slate-100/90',
        gradient: 'bg-gradient-to-r from-white via-slate-100 to-orange-50/70',
        texturePattern: 'marble',
      },
      {
        id: 'm2',
        name: 'Italian Calacatta Gold Optical Print',
        thickness: '0.2 mm',
        description: 'Thermal transfer print capturing organic grey and amber quartz veining.',
        color: 'from-slate-100 to-amber-50',
        gradient: 'bg-gradient-to-r from-slate-100 via-amber-50/70 to-slate-200',
        texturePattern: 'marble',
      },
      {
        id: 'm3',
        name: 'PVC + Calcium Carbonate Stone Board',
        thickness: '2.2 mm',
        description: 'Dense calcium-carbonate stone powder matrix providing rigid dimensional stability.',
        color: 'from-slate-300 to-slate-400',
        gradient: 'bg-gradient-to-r from-slate-300 via-slate-200 to-slate-400',
        texturePattern: 'stone',
      },
      {
        id: 'm4',
        name: 'Cross-Hatched Primer Bonding Backing',
        thickness: '0.3 mm',
        description: 'Micro-etched backing creating mechanical lock with silicone adhesives and wall substrate.',
        color: 'from-slate-400 to-slate-500',
        gradient: 'bg-gradient-to-r from-slate-500 via-slate-400 to-slate-600',
        texturePattern: 'backing',
      },
    ],
  },
  {
    id: 'spc-flooring',
    productId: 'spc-rigid-core-flooring-oak',
    name: 'Waterproof SPC Rigid Core Flooring',
    subtitle: 'Stone polymer composite interlocking planks with acoustic IXPE backing',
    category: 'Flooring Systems',
    density: '2.1 g/cm³ Solid Stone Core',
    fireRating: 'Class B1 Non-Flammable',
    waterproof: '100% Submersion Proof',
    layers: [
      {
        id: 'f1',
        name: 'Commercial Polyurethane Wear Layer',
        thickness: '0.5 mm',
        description: 'Ceramic micro-bead infused transparent shield resisting heavy foot traffic and stiletto dents.',
        color: 'from-amber-100/60 to-white/80',
        gradient: 'bg-gradient-to-r from-amber-50/90 via-white/80 to-amber-100/70',
        texturePattern: 'backing',
      },
      {
        id: 'f2',
        name: 'Embossed-in-Register Oak Wood Film',
        thickness: '0.3 mm',
        description: 'Grain-matched decorative layer aligning tactile micro-grooves with the visual grain.',
        color: 'from-amber-600 to-yellow-800',
        gradient: 'bg-gradient-to-r from-amber-700 via-amber-600 to-stone-700',
        texturePattern: 'wood',
      },
      {
        id: 'f3',
        name: 'Limestone Composite Click-Lock Core',
        thickness: '4.0 mm',
        description: 'Limestone powder and polymer stabilizers milled with German Unilin interlocking tongues.',
        color: 'from-stone-400 to-stone-500',
        gradient: 'bg-gradient-to-r from-stone-500 via-stone-400 to-stone-600',
        texturePattern: 'core',
      },
      {
        id: 'f4',
        name: 'IXPE High-Density Acoustic Underlay',
        thickness: '1.0 mm',
        description: 'Irradiated cross-linked polyethylene reducing impact footstep noise by up to 21 dB.',
        color: 'from-slate-800 to-slate-900',
        gradient: 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-950',
        texturePattern: 'backing',
      },
    ],
  },
];

export const MaterialMotionStudio: React.FC<MaterialMotionStudioProps> = ({
  onOpenEnquiryModal,
  onSelectProductById,
}) => {
  const [activeSpecimenId, setActiveSpecimenId] = useState('wpc-louver');
  const [explosionProgress, setExplosionProgress] = useState(55); // 0 (flat assembled) to 100 (fully exploded)
  const [activeSimulation, setActiveSimulation] = useState<'none' | 'water' | 'shield' | 'sun'>('water');
  const [hoveredLayerIndex, setHoveredLayerIndex] = useState<number | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement | null>(null);

  const specimen = SPECIMENS.find((s) => s.id === activeSpecimenId) || SPECIMENS[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -16;
    setTilt({ x: Math.max(-12, Math.min(12, y)), y: Math.max(-12, Math.min(12, x)) });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHoveredLayerIndex(null);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white via-orange-50/30 to-slate-50 border-t border-slate-200/80 overflow-hidden relative isolate">
      {/* Ambient background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-orange-400/10 via-rose-300/10 to-amber-200/15 blur-3xl rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 mb-2">
              <Sparkles className="w-4 h-4 text-orange-500 animate-spin" style={{ animationDuration: '8s' }} />
              <span>Interactive Motion Studio</span>
              <span aria-hidden="true">·</span>
              <span>Engineering Anatomy</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
              Explore Inside the Engineered Layers
            </h2>
            <p className="mt-3 text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              Drag the explosion slider and trigger live environmental physics to see how Kshiti materials resist Karnataka's monsoon damp, wood borers, and tropical wear.
            </p>
          </div>

          {/* Material Selector Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-100/80 backdrop-blur-sm rounded-xl border border-slate-200 self-start lg:self-end">
            {SPECIMENS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setActiveSpecimenId(s.id);
                  setHoveredLayerIndex(null);
                }}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-200 whitespace-nowrap ${
                  activeSpecimenId === s.id
                    ? 'bg-white text-orange-600 shadow-sm shadow-orange-500/10 border border-slate-200/80 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                {s.name.split(' ')[1] || s.name}
              </button>
            ))}
          </div>
        </div>

        {/* Studio Interactive Card Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Visualizer: Interactive 3D Exploded Layer Motion Graphic */}
          <div
            ref={containerRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="lg:col-span-7 xl:col-span-8 bg-gradient-to-b from-slate-900 to-slate-950 rounded-2xl p-6 sm:p-8 text-white shadow-2xl border border-slate-800/80 relative overflow-hidden flex flex-col justify-between min-h-[540px] sm:min-h-[580px]"
          >
            {/* Architectural Isometric Grid Background */}
            <div
              className="absolute inset-0 opacity-15 [background-image:linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none"
              aria-hidden="true"
            />

            {/* Top Toolbar: Active Specimen Status & Simulation Modes */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="text-[11px] font-mono tracking-wider text-orange-400 uppercase">
                  Specimen: {specimen.id}
                </span>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>{specimen.name}</span>
                </h3>
              </div>

              {/* Simulation Mode Buttons */}
              <div className="flex items-center gap-1.5 bg-slate-800/80 backdrop-blur-md p-1 rounded-lg border border-slate-700/60">
                <button
                  type="button"
                  onClick={() => setActiveSimulation(activeSimulation === 'water' ? 'none' : 'water')}
                  title="Simulate Monsoon Waterproofness"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                    activeSimulation === 'water'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <Droplets className="w-3.5 h-3.5" />
                  <span>Moisture</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSimulation(activeSimulation === 'shield' ? 'none' : 'shield')}
                  title="Simulate Termite & Borer Ingress Barrier"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                    activeSimulation === 'shield'
                      ? 'bg-orange-600 text-white shadow-md shadow-orange-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Anti-Borer</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSimulation(activeSimulation === 'sun' ? 'none' : 'sun')}
                  title="Simulate UV Solar Reflection"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                    activeSimulation === 'sun'
                      ? 'bg-amber-500 text-slate-900 shadow-md shadow-amber-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>UV Glare</span>
                </button>
              </div>
            </div>

            {/* 3D Isometric Exploded Stage */}
            <div
              className="relative z-10 flex-1 flex items-center justify-center py-10 transition-transform duration-300 ease-out"
              style={{
                perspective: '1200px',
              }}
            >
              <div
                className="relative w-full max-w-md h-72 sm:h-80 transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${26 + tilt.x}deg) rotateZ(${-28 + tilt.y}deg) scale(0.95)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Simulated Environmental Effects */}
                {activeSimulation === 'water' && (
                  <div className="absolute inset-0 pointer-events-none z-50">
                    {/* Water droplets trickling over the top layer */}
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-2.5 h-2.5 bg-blue-400/90 rounded-full shadow-lg shadow-blue-400/80 animate-ping"
                        style={{
                          left: `${20 + (i * 10)}%`,
                          top: `${15 + (i * 7)}%`,
                          animationDuration: `${1.2 + (i * 0.3)}s`,
                          animationIterationCount: 'infinite',
                        }}
                      />
                    ))}
                    <div className="absolute top-2 left-6 bg-blue-500/80 backdrop-blur-md px-3 py-1 rounded text-[11px] font-bold text-white shadow-lg">
                      100% Water Submersion: Zero Swelling
                    </div>
                  </div>
                )}

                {activeSimulation === 'shield' && (
                  <div className="absolute inset-0 pointer-events-none z-50 flex items-center justify-center">
                    <div className="w-full h-full border-2 border-orange-400/80 rounded-2xl animate-pulse bg-orange-500/10 shadow-[0_0_35px_rgba(234,88,12,0.4)]" />
                    <div className="absolute top-2 left-6 bg-orange-600/90 backdrop-blur-md px-3 py-1 rounded text-[11px] font-bold text-white shadow-lg">
                      Borer Immune Resin Barrier Active
                    </div>
                  </div>
                )}

                {activeSimulation === 'sun' && (
                  <div className="absolute inset-0 pointer-events-none z-50">
                    <div className="absolute -top-10 -right-10 w-44 h-44 bg-amber-400/20 blur-2xl rounded-full" />
                    <div className="w-full h-full bg-gradient-to-tr from-transparent via-amber-200/25 to-white/30 rounded-xl" />
                    <div className="absolute top-2 left-6 bg-amber-500 text-slate-900 font-bold px-3 py-1 rounded text-[11px] shadow-lg">
                      UV-Curated Anti-Yellowing Shield
                    </div>
                  </div>
                )}

                {/* The 4 Exploded Layers */}
                {specimen.layers.map((layer, idx) => {
                  const isHovered = hoveredLayerIndex === idx;
                  // Dynamic separation distance based on explosionProgress
                  const spreadFactor = (explosionProgress / 100) * 62;
                  const zOffset = (specimen.layers.length - 1 - idx) * spreadFactor;
                  const yOffset = (specimen.layers.length - 1 - idx) * -(spreadFactor * 0.9);

                  return (
                    <div
                      key={layer.id}
                      onMouseEnter={() => setHoveredLayerIndex(idx)}
                      onMouseLeave={() => setHoveredLayerIndex(null)}
                      className={`absolute inset-x-0 h-40 sm:h-44 rounded-xl border transition-all duration-300 cursor-pointer ${
                        isHovered
                          ? 'border-orange-400 shadow-[0_20px_50px_rgba(234,88,12,0.5)] scale-[1.03] ring-2 ring-orange-400/60'
                          : 'border-white/30 shadow-[0_15px_30px_rgba(0,0,0,0.6)]'
                      } ${layer.gradient}`}
                      style={{
                        transform: `translate3d(0, ${yOffset}px, ${zOffset}px)`,
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      {/* Layer edge 3D thickness bevel */}
                      <div className="absolute inset-x-0 -bottom-2.5 h-3 bg-black/40 rounded-b-xl border-t border-white/20" />

                      {/* Tactile Surface Simulation Pattern */}
                      <div className="absolute inset-0 rounded-xl overflow-hidden opacity-30 pointer-events-none">
                        {layer.texturePattern === 'wood' && (
                          <div className="w-full h-full [background:repeating-linear-gradient(45deg,rgba(0,0,0,0.15),rgba(0,0,0,0.15)_3px,transparent_3px,transparent_10px)]" />
                        )}
                        {layer.texturePattern === 'marble' && (
                          <div className="w-full h-full [background:radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.7),transparent_70%)]" />
                        )}
                        {layer.texturePattern === 'core' && (
                          <div className="w-full h-full [background:repeating-radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.1),rgba(255,255,255,0.1)_2px,transparent_2px,transparent_6px)]" />
                        )}
                      </div>

                      {/* Gloss Shimmer Light Sweep */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none rounded-xl" />

                      {/* Floating Indicator Label */}
                      <div
                        className={`absolute -right-6 top-3 sm:top-4 bg-slate-950/90 backdrop-blur-md px-3 py-1.5 rounded-lg border transition-all duration-200 text-left ${
                          isHovered
                            ? 'border-orange-400 text-orange-300 scale-105 shadow-lg'
                            : 'border-slate-700/80 text-slate-200'
                        }`}
                        style={{
                          transform: 'translateZ(20px)',
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-orange-500" />
                          <span className="text-xs font-bold whitespace-nowrap">
                            {layer.name}
                          </span>
                          <span className="text-[10px] font-mono text-orange-400 bg-orange-950/80 px-1.5 py-0.5 rounded">
                            {layer.thickness}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Controls: Explosion Slider & Reset */}
            <div className="relative z-10 pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <Sliders className="w-4 h-4 text-orange-400 shrink-0" />
                <span className="text-xs font-medium text-slate-300 whitespace-nowrap">
                  Layer Separation:
                </span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={explosionProgress}
                  onChange={(e) => setExplosionProgress(Number(e.target.value))}
                  aria-label="Explosion layer separation slider"
                  className="w-full accent-orange-500 bg-slate-700 h-1.5 rounded-lg cursor-pointer"
                />
                <span className="text-xs font-mono text-orange-400 w-9 text-right font-bold">
                  {explosionProgress}%
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setExplosionProgress(explosionProgress === 0 ? 70 : 0)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors inline-flex items-center gap-1.5"
                >
                  {explosionProgress === 0 ? (
                    <>
                      <Maximize2 className="w-3.5 h-3.5 text-orange-400" />
                      <span>Explode</span>
                    </>
                  ) : (
                    <>
                      <Minimize2 className="w-3.5 h-3.5 text-orange-400" />
                      <span>Assemble</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setExplosionProgress(55);
                    setTilt({ x: 0, y: 0 });
                    setActiveSimulation('water');
                  }}
                  title="Reset Motion Studio View"
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Information & Layer Specs Inspector */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-6">
            
            {/* Specimen Key Metrics Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm">
              <span className="text-xs font-bold tracking-wide text-orange-600 uppercase">
                {specimen.category}
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1 mb-2">
                {specimen.name}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {specimen.subtitle}
              </p>

              <div className="grid grid-cols-2 gap-3.5 pt-4 border-t border-slate-100 text-xs">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                  <span className="text-slate-400 block text-[11px] mb-1 font-medium">Core Density</span>
                  <span className="font-mono font-bold text-slate-800">{specimen.density}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                  <span className="text-slate-400 block text-[11px] mb-1 font-medium">Fire Resistance</span>
                  <span className="font-semibold text-emerald-700">{specimen.fireRating}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70 col-span-2 flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 block text-[11px] font-medium">Moisture Rating</span>
                    <span className="font-semibold text-blue-700">{specimen.waterproof}</span>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                </div>
              </div>
            </div>

            {/* Interactive Layer Breakdown Accordion / List */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-orange-500" />
                  <span>Layer Engineering Stack</span>
                </h4>
                <span className="text-xs text-slate-400 font-mono">
                  {specimen.layers.length} Layers
                </span>
              </div>

              <div className="space-y-3">
                {specimen.layers.map((layer, idx) => {
                  const isHovered = hoveredLayerIndex === idx;
                  return (
                    <div
                      key={layer.id}
                      onMouseEnter={() => setHoveredLayerIndex(idx)}
                      onMouseLeave={() => setHoveredLayerIndex(null)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                        isHovered
                          ? 'border-orange-400 bg-orange-50/60 shadow-xs'
                          : 'border-slate-200/70 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold ${
                              isHovered
                                ? 'bg-orange-600 text-white'
                                : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <span className="text-xs font-bold text-slate-900">
                            {layer.name}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono font-semibold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                          {layer.thickness}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed pl-7">
                        {layer.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenEnquiryModal(specimen.name)}
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-red-600 to-orange-500 rounded-xl hover:from-red-700 hover:to-orange-600 shadow-sm transition-all"
                >
                  <span>Get Spec Sheet &amp; Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProductById(specimen.productId)}
                  className="w-full sm:w-auto px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                >
                  View in catalogue
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
