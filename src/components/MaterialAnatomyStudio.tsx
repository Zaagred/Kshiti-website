import React, { useState, useEffect, useRef } from 'react';
import {
  Layers,
  Play,
  Pause,
  RotateCcw,
  Compass,
  ShieldCheck,
  Droplets,
  Flame,
  Bug,
  Hammer,
  CheckCircle2,
  ArrowRight,
  Info,
  Maximize2,
  Sparkles,
  ChevronRight,
  MessageCircle,
  FileText,
  Sliders,
  Check,
  AlertTriangle,
} from 'lucide-react';
import {
  MATERIAL_ANATOMIES,
  MaterialAnatomyItem,
  AnatomicalLayer,
} from '../data/materialAnatomyData';
import { getWhatsAppUrl } from '../data/businessConfig';

interface MaterialAnatomyStudioProps {
  onOpenEnquiryModal: (productName?: string) => void;
  initialMaterialId?: string;
}

type ViewAnglePreset = 'isometric' | 'crossSection' | 'elevation';
type ActiveTab = 'exploded' | 'applications' | 'installation' | 'labSimulator';

export const MaterialAnatomyStudio: React.FC<MaterialAnatomyStudioProps> = ({
  onOpenEnquiryModal,
  initialMaterialId,
}) => {
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>(
    initialMaterialId || 'wpc-fluted'
  );
  const [activeTab, setActiveTab] = useState<ActiveTab>('exploded');
  const [explodeFactor, setExplodeFactor] = useState<number>(0.65); // 0.0 to 1.0
  const [isAutoAnimating, setIsAutoAnimating] = useState<boolean>(true);
  const [viewAngle, setViewAngle] = useState<ViewAnglePreset>('isometric');
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);
  const [isolatedLayerId, setIsolatedLayerId] = useState<string | null>(null);
  const [activeTestKey, setActiveTestKey] = useState<'water' | 'termite' | 'fire' | 'traffic'>('water');
  const [testSimulating, setTestSimulating] = useState<boolean>(false);

  const animationFrameRef = useRef<number | null>(null);
  const animTimeRef = useRef<number>(0);

  const material =
    MATERIAL_ANATOMIES.find((m) => m.id === selectedMaterialId) ||
    MATERIAL_ANATOMIES[0];

  const activeLayer: AnatomicalLayer =
    material.layers.find((l) => l.id === selectedLayerId) || material.layers[1];

  // Auto-oscillation loop for exploding motion graphics
  useEffect(() => {
    if (!isAutoAnimating) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      return;
    }

    let lastTimestamp = performance.now();
    const animate = (now: number) => {
      const delta = (now - lastTimestamp) / 1000;
      lastTimestamp = now;
      animTimeRef.current += delta * 0.7; // Speed factor
      // Smooth sinusoidal oscillation between 0.15 and 0.95
      const wave = (Math.sin(animTimeRef.current) + 1) / 2; // 0 to 1
      const factor = 0.15 + wave * 0.8;
      setExplodeFactor(factor);
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isAutoAnimating]);

  // Reset selected layer when changing material
  const handleSelectMaterial = (id: string) => {
    setSelectedMaterialId(id);
    setSelectedLayerId(null);
    setIsolatedLayerId(null);
  };

  // Run a quick simulation pulse when switching climate tests
  const handleTriggerTest = (key: 'water' | 'termite' | 'fire' | 'traffic') => {
    setActiveTestKey(key);
    setTestSimulating(true);
    setTimeout(() => {
      setTestSimulating(false);
    }, 800);
  };

  // Perspective transforms based on view angle preset
  const getCameraStyle = () => {
    switch (viewAngle) {
      case 'crossSection':
        return {
          transform: 'rotateX(14deg) rotateY(-28deg) rotateZ(0deg)',
        };
      case 'elevation':
        return {
          transform: 'rotateX(62deg) rotateZ(-12deg) rotateY(6deg)',
        };
      case 'isometric':
      default:
        return {
          transform: 'rotateX(54deg) rotateZ(-34deg) rotateY(12deg)',
        };
    }
  };

  const maxLayers = material.layers.length;

  return (
    <section
      id="anatomy"
      className="py-16 lg:py-24 bg-gradient-to-b from-stone-900 via-zinc-900 to-stone-950 text-slate-100 relative overflow-hidden"
    >
      {/* Subtle blueprint grid overlay for technical lab aesthetic */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none [background-image:linear-gradient(to_right,#ea580c_1px,transparent_1px),linear-gradient(to_bottom,#ea580c_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
        aria-hidden="true"
      />

      {/* Ambient warm technical glow spots */}
      <div
        className="absolute top-1/4 -left-48 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 -right-48 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16">
        {/* Section Header with Clean Metadata */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-semibold text-orange-400 tracking-wider uppercase mb-2">
              <span>Interactive Engineering Studio</span>
              <span aria-hidden="true">·</span>
              <span>Layer-by-Layer Deconstruction</span>
              <span aria-hidden="true">·</span>
              <span>Monsoon Proofing</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display">
              Exploded Material Anatomy &amp; Application Studio
            </h2>
            <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
              Inspect the inner cross-sectional architecture of Kshiti materials. Scrub the exploded
              motion slider to peel back UV shields, core composite resins, acoustic cavities, and
              interlocking anchors.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenEnquiryModal(material.name)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-rose-600 rounded-full hover:from-orange-500 hover:to-rose-500 shadow-lg shadow-orange-950/40 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <span>Get Material Spec Sheet</span>
              <FileText className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={getWhatsAppUrl(material.name, 'Material Anatomy Consultation')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-400 bg-emerald-950/50 border border-emerald-700/50 hover:bg-emerald-900/60 transition-colors rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              <span>WhatsApp Lab Expert</span>
            </a>
          </div>
        </div>

        {/* Material Selection Tabs (Interactive Filter / Segmented Selector) */}
        <div className="pt-6 pb-6 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 min-w-max p-1.5 bg-zinc-950/80 border border-zinc-800 rounded-2xl">
            {MATERIAL_ANATOMIES.map((item) => {
              const isSelected = item.id === selectedMaterialId;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectMaterial(item.id)}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-r from-orange-600 to-rose-600 text-white shadow-md shadow-orange-900/40'
                      : 'text-slate-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-75">{item.shortCode}</span>
                  <span className="font-bold">{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Studio Navigation Tabs (Exploded Motion / Applications / Installation / Lab) */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('exploded')}
              className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                activeTab === 'exploded'
                  ? 'bg-zinc-800 text-orange-400 border border-orange-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-zinc-900'
              }`}
            >
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>Exploded 3D Motion</span>
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                activeTab === 'applications'
                  ? 'bg-zinc-800 text-orange-400 border border-orange-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-zinc-900'
              }`}
            >
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
              <span>How It Is Applicable</span>
            </button>
            <button
              onClick={() => setActiveTab('installation')}
              className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                activeTab === 'installation'
                  ? 'bg-zinc-800 text-orange-400 border border-orange-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-zinc-900'
              }`}
            >
              <Hammer className="w-4 h-4" aria-hidden="true" />
              <span>Installation Steps</span>
            </button>
            <button
              onClick={() => setActiveTab('labSimulator')}
              className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                activeTab === 'labSimulator'
                  ? 'bg-zinc-800 text-orange-400 border border-orange-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-zinc-900'
              }`}
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Climate &amp; Lab Bench</span>
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-xs font-mono text-slate-400">
            <span>Profile: {material.profileDimensions}</span>
            <span aria-hidden="true">·</span>
            <span>Density: {material.density}</span>
          </div>
        </div>

        {/* TAB 1: EXPLODED 3D MOTION GRAPHICS CANVAS */}
        {activeTab === 'exploded' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: 3D Exploded Interactive Motion Graphics Stage */}
            <div className="lg:col-span-7 2xl:col-span-8 flex flex-col gap-4">
              {/* The 3D Canvas Box */}
              <div className="relative w-full h-[480px] sm:h-[540px] lg:h-[600px] rounded-2xl bg-gradient-to-br from-zinc-950 via-stone-950 to-zinc-900 border border-zinc-800 shadow-2xl overflow-hidden flex items-center justify-center select-none group">
                {/* 3D Depth Grid Floor */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-20"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at center, #ea580c 1px, transparent 1px), linear-gradient(to right, #3f3f46 1px, transparent 1px), linear-gradient(to bottom, #3f3f46 1px, transparent 1px)',
                    backgroundSize: '40px 40px, 40px 40px, 40px 40px',
                    transform: 'perspective(600px) rotateX(60deg) translateY(120px) scale(2.2)',
                  }}
                  aria-hidden="true"
                />

                {/* Status HUD in Top-Left */}
                <div className="absolute top-4 left-4 z-20 flex flex-col gap-1 pointer-events-none">
                  <div className="flex items-center gap-2 text-xs font-mono text-orange-400 font-bold bg-zinc-900/80 backdrop-blur-md px-3 py-1 rounded-md border border-zinc-700/60">
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                    <span>3D DECONSTRUCT ENGINE</span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono ml-1">
                    Separation: {Math.round(explodeFactor * 100)}% · Layers: {material.layers.length}
                  </div>
                </div>

                {/* Perspective View Angle Controls Top-Right */}
                <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-zinc-900/90 backdrop-blur-md p-1.5 rounded-xl border border-zinc-800">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 px-2 hidden sm:inline">
                    Angle
                  </span>
                  <button
                    onClick={() => setViewAngle('isometric')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors ${
                      viewAngle === 'isometric'
                        ? 'bg-orange-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                    title="Isometric 3D Perspective"
                  >
                    3D Iso
                  </button>
                  <button
                    onClick={() => setViewAngle('crossSection')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors ${
                      viewAngle === 'crossSection'
                        ? 'bg-orange-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                    title="Side Cross-Section Profile"
                  >
                    Cross-Section
                  </button>
                  <button
                    onClick={() => setViewAngle('elevation')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors ${
                      viewAngle === 'elevation'
                        ? 'bg-orange-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                    title="Top Architectural View"
                  >
                    Top Elevation
                  </button>
                </div>

                {/* 3D Model Stage Container with Hardware Acceleration */}
                <div
                  className="relative w-80 sm:w-96 md:w-[440px] h-64 sm:h-72 transition-transform duration-700 ease-out"
                  style={{
                    perspective: '1400px',
                    perspectiveOrigin: '50% 50%',
                  }}
                >
                  <div
                    className="w-full h-full relative transition-transform duration-500 ease-out"
                    style={{
                      transformStyle: 'preserve-3d',
                      ...getCameraStyle(),
                    }}
                  >
                    {/* Shadow Plate on the Floor */}
                    <div
                      className="absolute inset-0 rounded-2xl bg-black/60 blur-2xl transition-all duration-300"
                      style={{
                        transform: `translateZ(-140px) scale(${1 + explodeFactor * 0.4})`,
                      }}
                      aria-hidden="true"
                    />

                    {/* Rendering the Exploded Anatomical Layers */}
                    {material.layers.map((layer, index) => {
                      const isSelected = selectedLayerId === layer.id;
                      const isIsolated = isolatedLayerId === layer.id;
                      const isOtherHidden = isolatedLayerId && !isIsolated;

                      if (isOtherHidden) return null;

                      // Calculate Z-height translation based on explodeFactor
                      // Layer 1 is highest (Z + positive), bottom layer is lowest
                      const layerStepDistance = 75; // px per layer step at 100%
                      const zOffset =
                        (maxLayers - 1 - index - (maxLayers - 1) / 2) *
                        layerStepDistance *
                        explodeFactor;
                      // Optional slight horizontal offset to create diagonal industrial exploded draft effect
                      const xOffset =
                        (index - (maxLayers - 1) / 2) * 14 * explodeFactor;
                      const yOffset =
                        -(index - (maxLayers - 1) / 2) * 18 * explodeFactor;

                      return (
                        <div
                          key={layer.id}
                          onClick={() => {
                            setSelectedLayerId(layer.id);
                            setIsAutoAnimating(false);
                          }}
                          className={`absolute inset-0 rounded-xl transition-all duration-300 cursor-pointer ${
                            isSelected
                              ? 'ring-2 ring-orange-400 shadow-[0_0_35px_rgba(249,115,22,0.45)]'
                              : 'hover:ring-1 hover:ring-orange-300/60'
                          }`}
                          style={{
                            transform: `translate3d(${xOffset}px, ${yOffset}px, ${zOffset}px) scale(${
                              isSelected ? 1.04 : 1
                            })`,
                            transformStyle: 'preserve-3d',
                            transitionProperty: 'transform, box-shadow, ring',
                          }}
                        >
                          {/* Top Face of the Layer Slab */}
                          <div
                            className={`w-full h-full rounded-xl bg-gradient-to-r ${layer.visualGradient} border p-4 flex flex-col justify-between relative overflow-hidden backdrop-blur-xs`}
                            style={{
                              borderColor: isSelected ? '#f97316' : layer.edgeColor,
                              boxShadow: `0 15px 30px -10px rgba(0,0,0,0.7), inset 0 1px 1px rgba(255,255,255,0.25)`,
                            }}
                          >
                            {/* Layer Texture Simulator */}
                            {layer.patternType === 'woodgrain' && (
                              <div
                                className="absolute inset-0 opacity-25 pointer-events-none [background-image:repeating-linear-gradient(45deg,#000_0px,#000_2px,transparent_2px,transparent_8px)]"
                                aria-hidden="true"
                              />
                            )}
                            {layer.patternType === 'acoustic' && (
                              <div
                                className="absolute inset-0 opacity-30 pointer-events-none flex justify-around items-center px-4"
                                aria-hidden="true"
                              >
                                <div className="w-5 h-28 bg-black/60 rounded-sm" />
                                <div className="w-5 h-28 bg-black/60 rounded-sm" />
                                <div className="w-5 h-28 bg-black/60 rounded-sm" />
                                <div className="w-5 h-28 bg-black/60 rounded-sm" />
                              </div>
                            )}
                            {layer.patternType === 'uv' && (
                              <div
                                className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-white/10 pointer-events-none"
                                aria-hidden="true"
                              />
                            )}

                            {/* Layer Surface Label Badge */}
                            <div className="relative z-10 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span
                                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-mono text-white shadow-sm"
                                  style={{ backgroundColor: layer.accentColor }}
                                >
                                  {layer.layerNumber}
                                </span>
                                <span className="text-xs sm:text-sm font-bold text-white drop-shadow-md">
                                  {layer.name}
                                </span>
                              </div>
                              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-black/50 text-orange-200 border border-white/20">
                                {layer.thickness}
                              </span>
                            </div>

                            {/* Bottom Micro Details on Face */}
                            <div className="relative z-10 flex items-end justify-between text-[11px] text-white/90 font-medium">
                              <span className="truncate max-w-[220px] drop-shadow-xs">
                                {layer.tagline}
                              </span>
                              <span className="font-mono text-[10px] text-white/70">
                                L-{layer.layerNumber}
                              </span>
                            </div>
                          </div>

                          {/* 3D Extruded Slab Edge Thickness Simulation (Bevel) */}
                          <div
                            className="absolute -bottom-2.5 left-0 right-0 h-3 rounded-b-xl opacity-90 pointer-events-none"
                            style={{
                              backgroundColor: layer.edgeColor,
                              transform: 'rotateX(-60deg) translateY(2px)',
                              transformOrigin: 'top',
                            }}
                            aria-hidden="true"
                          />

                          {/* Leader Line / Callout Marker if Exploded and Selected */}
                          {isSelected && explodeFactor > 0.35 && (
                            <div
                              className="absolute top-1/2 -right-8 w-16 h-0.5 bg-orange-400 pointer-events-none animate-pulse"
                              style={{
                                transform: 'rotateZ(0deg)',
                              }}
                            >
                              <div className="absolute -right-1 -top-1 w-2.5 h-2.5 rounded-full bg-orange-400 shadow-md shadow-orange-500" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Canvas Interactive Controls Overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 bg-zinc-950/85 backdrop-blur-md p-3 rounded-xl border border-zinc-800">
                  {/* Explode Motion Slider */}
                  <div className="flex items-center gap-3 flex-1 min-w-[220px]">
                    <Sliders className="w-4 h-4 text-orange-400 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold text-slate-300 whitespace-nowrap">
                      Explode Motion:
                    </span>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={explodeFactor}
                      onChange={(e) => {
                        setIsAutoAnimating(false);
                        setExplodeFactor(parseFloat(e.target.value));
                      }}
                      className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
                      aria-label="Layer explosion distance slider"
                    />
                    <span className="text-xs font-mono text-orange-400 font-bold min-w-[3ch]">
                      {Math.round(explodeFactor * 100)}%
                    </span>
                  </div>

                  {/* Play/Pause Motion Loop & Reset Controls */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setIsAutoAnimating(!isAutoAnimating)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                        isAutoAnimating
                          ? 'bg-orange-600/20 text-orange-400 border-orange-500/50'
                          : 'bg-zinc-800 text-slate-300 border-zinc-700 hover:text-white'
                      }`}
                      title={isAutoAnimating ? 'Pause auto motion' : 'Play continuous exploding motion loop'}
                    >
                      {isAutoAnimating ? (
                        <>
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Motion Loop</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Play Motion</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        setIsAutoAnimating(false);
                        setExplodeFactor(0.0);
                        setSelectedLayerId(null);
                        setIsolatedLayerId(null);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-400 hover:text-white bg-zinc-800/80 rounded-lg border border-zinc-700 hover:bg-zinc-800 transition-colors"
                      title="Compact back to installed assembled profile"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Assemble</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Layer Selection Chips Row Below 3D View */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                <span className="text-xs font-mono text-slate-400 shrink-0 mr-1">Select Layer:</span>
                {material.layers.map((layer) => {
                  const isSelected = layer.id === activeLayer.id;
                  return (
                    <button
                      key={layer.id}
                      onClick={() => {
                        setSelectedLayerId(layer.id);
                        setIsAutoAnimating(false);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                        isSelected
                          ? 'bg-orange-500/20 text-orange-300 border border-orange-500/60 font-bold'
                          : 'bg-zinc-900 text-slate-400 hover:text-white border border-zinc-800'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: layer.accentColor }}
                      />
                      <span>L{layer.layerNumber}: {layer.name.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 5 Columns: Deep Anatomical Layer Inspector & Engineering Specs */}
            <div className="lg:col-span-5 2xl:col-span-4 flex flex-col gap-4">
              <div className="bg-zinc-950/90 rounded-2xl border border-zinc-800 p-6 shadow-xl relative overflow-hidden">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold text-white shadow-sm"
                      style={{ backgroundColor: activeLayer.accentColor }}
                    >
                      {activeLayer.layerNumber}
                    </span>
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-orange-400">
                        Anatomical Layer {activeLayer.layerNumber} of {material.layers.length}
                      </div>
                      <h3 className="text-lg font-bold text-white font-display">
                        {activeLayer.name}
                      </h3>
                    </div>
                  </div>

                  <span className="font-mono text-xs font-bold text-orange-400 bg-orange-950/50 px-2.5 py-1 rounded-md border border-orange-800/40">
                    {activeLayer.thickness}
                  </span>
                </div>

                <div className="py-4 space-y-4">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Material Formulation &amp; Chemistry:
                    </span>
                    <p className="mt-1 text-sm text-slate-200 leading-relaxed font-medium">
                      {activeLayer.composition}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Primary Architectural Function:
                    </span>
                    <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                      {activeLayer.function}
                    </p>
                  </div>

                  {/* Certified Metrics & Lab Thresholds */}
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 block">
                      Certified Lab Benchmarks:
                    </span>
                    <div className="grid grid-cols-1 gap-2">
                      {Object.entries(activeLayer.metrics).map(([key, val]) => (
                        <div
                          key={key}
                          className="flex items-center justify-between px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs"
                        >
                          <span className="text-slate-400">{key}</span>
                          <span className="font-mono font-semibold text-orange-300">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Layer Quick Isolation Toggle */}
                <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                  <button
                    onClick={() => {
                      if (isolatedLayerId === activeLayer.id) {
                        setIsolatedLayerId(null);
                      } else {
                        setIsolatedLayerId(activeLayer.id);
                        setIsAutoAnimating(false);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                      isolatedLayerId === activeLayer.id
                        ? 'bg-rose-600/20 text-rose-300 border-rose-500/60'
                        : 'bg-zinc-900 text-slate-400 hover:text-white border-zinc-800'
                    }`}
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {isolatedLayerId === activeLayer.id ? 'Show All Layers' : 'Isolate This Layer'}
                    </span>
                  </button>

                  <button
                    onClick={() => onOpenEnquiryModal(`${material.name} - ${activeLayer.name}`)}
                    className="text-xs font-semibold text-orange-400 hover:text-orange-300 inline-flex items-center gap-1"
                  >
                    <span>Enquire this layer</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Material Profile Fast Specs Box */}
              <div className="bg-zinc-950/60 rounded-2xl border border-zinc-800/80 p-5 text-xs text-slate-400 space-y-2.5">
                <div className="font-semibold text-slate-200 uppercase tracking-wider text-[11px] font-mono">
                  Full Composite Specifications:
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-800/60">
                  <span>Profile Dimensions</span>
                  <span className="font-mono text-slate-200">{material.profileDimensions}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-800/60">
                  <span>Total System Thickness</span>
                  <span className="font-mono text-slate-200">{material.totalThickness}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-800/60">
                  <span>Fire Propagation Class</span>
                  <span className="font-mono text-emerald-400 font-semibold">{material.fireRating}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-800/60">
                  <span>Water Absorption Rate</span>
                  <span className="font-mono text-cyan-400 font-semibold">{material.waterAbsorption}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Acoustic Damping Index</span>
                  <span className="font-mono text-amber-300">{material.soundDamping}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: HOW IT IS APPLICABLE WITH DETAILED EXPLANATION */}
        {activeTab === 'applications' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="max-w-3xl">
              <span className="text-xs font-mono uppercase tracking-wider text-orange-400">
                Real-World Implementation
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 font-display">
                How &amp; Where {material.name} Is Applicable
              </h3>
              <p className="mt-2 text-slate-400 text-sm sm:text-base leading-relaxed">
                Detailed deployment guidelines, substrate compatibility, and fixing methods
                engineered specifically for residential, commercial, and high-humidity hospitality
                spaces in Karnataka.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {material.applications.map((app) => (
                <div
                  key={app.id}
                  className="rounded-2xl bg-zinc-950 border border-zinc-800 p-6 flex flex-col justify-between hover:border-orange-500/40 transition-all group"
                >
                  <div>
                    <div className="text-xs font-mono text-orange-400 uppercase tracking-wider mb-2">
                      Scenario #{app.id.slice(-1)}
                    </div>
                    <h4 className="text-lg font-bold text-white group-hover:text-orange-300 transition-colors">
                      {app.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 mb-4">{app.subtitle}</p>

                    <div className="space-y-3 text-xs border-t border-zinc-800/80 pt-4">
                      <div>
                        <span className="font-mono text-[11px] text-slate-500 block uppercase">
                          Ideal Building Types:
                        </span>
                        <span className="text-slate-200 font-medium">{app.bestSuitedFor}</span>
                      </div>

                      <div>
                        <span className="font-mono text-[11px] text-slate-500 block uppercase">
                          Compatible Substrate:
                        </span>
                        <span className="text-slate-300">{app.recommendedSubstrate}</span>
                      </div>

                      <div>
                        <span className="font-mono text-[11px] text-slate-500 block uppercase">
                          Fixing &amp; Adhesive System:
                        </span>
                        <span className="text-orange-300 font-mono">{app.adhesiveOrFixing}</span>
                      </div>

                      <div>
                        <span className="font-mono text-[11px] text-slate-500 block uppercase">
                          Execution Speed:
                        </span>
                        <span className="text-slate-300 font-mono">{app.installationSpeed}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
                    <span className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{app.weatherResistance}</span>
                    </span>
                    <button
                      onClick={() => onOpenEnquiryModal(`${material.name} - ${app.title}`)}
                      className="text-xs font-semibold text-orange-400 hover:text-orange-300 inline-flex items-center gap-1"
                    >
                      <span>Enquire</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Substrate Compatibility Matrix */}
            <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-6 lg:p-8">
              <h4 className="text-lg font-bold text-white mb-4 font-display flex items-center gap-2">
                <Info className="w-5 h-5 text-orange-400" aria-hidden="true" />
                <span>Substrate Compatibility &amp; Preparation Rules</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <div className="font-bold text-emerald-400 mb-1 flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Plastered Brick &amp; Masonry
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    Prime surface with acrylic primer. Use MS Polymer snake beads combined with concealed mechanical starter clips.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <div className="font-bold text-emerald-400 mb-1 flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Existing Ceramic Tiles
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    Tile-over-tile compatible! Clean soap scum, scuff with a diamond pad, and bond with structural neutral-cure silicone.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <div className="font-bold text-emerald-400 mb-1 flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Marine Plywood / Drywall
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    Direct screwing or staple clipping into timber or gypsum studs without pre-drilling masonry anchors.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <div className="font-bold text-amber-400 mb-1 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" /> Uneven Uncured Screed
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    Level subfloors to ≤ 2mm tolerance over 2 meters. Allow concrete to cure at least 28 days prior to installation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: STEP-BY-STEP INSTALLATION WORKFLOW */}
        {activeTab === 'installation' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="max-w-3xl">
              <span className="text-xs font-mono uppercase tracking-wider text-orange-400">
                Field Installation Protocol
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 font-display">
                How to Install {material.name} Like a Master Craftsman
              </h3>
              <p className="mt-2 text-slate-400 text-sm sm:text-base leading-relaxed">
                Step-by-step verified installation workflow for architects, contractors, and DIY
                renovators with recommended tools and pro tips.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {material.installationSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl bg-zinc-950 border border-zinc-800 p-6 flex flex-col justify-between relative"
                >
                  <div className="absolute top-4 right-4 text-3xl font-extrabold font-mono text-zinc-800 select-none">
                    0{step.step}
                  </div>

                  <div>
                    <div className="w-8 h-8 rounded-full bg-orange-600/20 border border-orange-500/40 text-orange-400 font-mono text-xs font-bold flex items-center justify-center mb-3">
                      {step.step}
                    </div>
                    <h4 className="text-base font-bold text-white mb-1">{step.title}</h4>
                    <p className="text-xs text-orange-300/90 font-medium mb-3">{step.summary}</p>
                    <p className="text-xs text-slate-400 leading-relaxed">{step.instruction}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-800 space-y-2">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-500 block">
                        Required Tools:
                      </span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {step.toolsNeeded.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-slate-300 border border-zinc-800"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-orange-950/30 border border-orange-800/30 text-[11px] text-orange-200">
                      <span className="font-bold text-orange-400">Pro Tip: </span>
                      {step.proTip}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: CLIMATE RESILIENCE & LAB BENCH SIMULATOR */}
        {activeTab === 'labSimulator' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="max-w-3xl">
              <span className="text-xs font-mono uppercase tracking-wider text-orange-400">
                Extreme Weather Proofing
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 font-display">
                Climate Resilience Bench: Kshiti vs Conventional Materials
              </h3>
              <p className="mt-2 text-slate-400 text-sm sm:text-base leading-relaxed">
                Kodagu and coastal Karnataka experience heavy monsoons (up to 3,500mm rainfall) and
                intense insect infestation. Compare how our synthetic composite architecture beats
                plywood, MDF, and raw timber.
              </p>
            </div>

            {/* Test Selector Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                onClick={() => handleTriggerTest('water')}
                className={`p-4 rounded-xl border text-left transition-all ${
                  activeTestKey === 'water'
                    ? 'bg-cyan-950/60 border-cyan-500 text-white shadow-lg shadow-cyan-950/50'
                    : 'bg-zinc-950 border-zinc-800 text-slate-400 hover:text-white'
                }`}
              >
                <Droplets className="w-5 h-5 text-cyan-400 mb-2" aria-hidden="true" />
                <div className="font-bold text-sm">Water Submersion</div>
                <div className="text-[11px] text-slate-400">72h soak &amp; swell</div>
              </button>

              <button
                onClick={() => handleTriggerTest('termite')}
                className={`p-4 rounded-xl border text-left transition-all ${
                  activeTestKey === 'termite'
                    ? 'bg-amber-950/60 border-amber-500 text-white shadow-lg shadow-amber-950/50'
                    : 'bg-zinc-950 border-zinc-800 text-slate-400 hover:text-white'
                }`}
              >
                <Bug className="w-5 h-5 text-amber-400 mb-2" aria-hidden="true" />
                <div className="font-bold text-sm">Termite &amp; Borer</div>
                <div className="text-[11px] text-slate-400">Cellulose hunger test</div>
              </button>

              <button
                onClick={() => handleTriggerTest('fire')}
                className={`p-4 rounded-xl border text-left transition-all ${
                  activeTestKey === 'fire'
                    ? 'bg-rose-950/60 border-rose-500 text-white shadow-lg shadow-rose-950/50'
                    : 'bg-zinc-950 border-zinc-800 text-slate-400 hover:text-white'
                }`}
              >
                <Flame className="w-5 h-5 text-rose-400 mb-2" aria-hidden="true" />
                <div className="font-bold text-sm">Fire Retardancy</div>
                <div className="text-[11px] text-slate-400">Class B1 flame contact</div>
              </button>

              <button
                onClick={() => handleTriggerTest('traffic')}
                className={`p-4 rounded-xl border text-left transition-all ${
                  activeTestKey === 'traffic'
                    ? 'bg-emerald-950/60 border-emerald-500 text-white shadow-lg shadow-emerald-950/50'
                    : 'bg-zinc-950 border-zinc-800 text-slate-400 hover:text-white'
                }`}
              >
                <ShieldCheck className="w-5 h-5 text-emerald-400 mb-2" aria-hidden="true" />
                <div className="font-bold text-sm">Abrasion &amp; Impact</div>
                <div className="text-[11px] text-slate-400">High-traffic scratch</div>
              </button>
            </div>

            {/* Test Simulation Comparison Display Card */}
            {(() => {
              const test = material.climateTests[activeTestKey];
              return (
                <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-6 lg:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-orange-400">
                        {test.testingStandard}
                      </div>
                      <h4 className="text-xl font-bold text-white mt-1">{test.title}</h4>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-700 text-xs text-slate-300 font-mono">
                      <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                      <span>{testSimulating ? 'Simulating Test Rig...' : 'Verified Lab Data'}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8 items-center">
                    {/* Kshiti Material Performance Column */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-zinc-900 to-zinc-950 border border-emerald-600/40 relative overflow-hidden shadow-xl">
                      <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold mb-1">
                        Kshiti Material Solution
                      </div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono my-2">
                        {test.kshitiMetric}
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 bg-emerald-950/70 px-2.5 py-1 rounded-md border border-emerald-800/60 mb-4">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{test.kshitiStatus}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{test.explanation}</p>
                    </div>

                    {/* Conventional Material Failure Column */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-rose-950/30 via-zinc-900 to-zinc-950 border border-rose-900/40 relative overflow-hidden">
                      <div className="text-xs font-mono uppercase tracking-wider text-rose-400 font-bold mb-1">
                        Conventional Plywood / MDF / Parquet
                      </div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-slate-300 font-mono my-2 line-through opacity-70">
                        {test.conventionalMetric}
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-300 bg-rose-950/70 px-2.5 py-1 rounded-md border border-rose-800/60 mb-4">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>{test.conventionalStatus}</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Traditional organic wood products degrade rapidly in Kodagu humidity, swelling at
                        plumbing edges and providing an organic buffet for white ants.
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </section>
  );
};
