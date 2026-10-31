import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  Layers,
  Sparkles,
  ShieldCheck,
  Droplets,
  RotateCcw,
  Play,
  Pause,
  Maximize2,
  CheckCircle2,
  Info,
  ArrowRight,
  Flame,
  VolumeX,
  Gauge,
  Sliders,
  Eye,
  Activity,
  ChevronRight,
  FileText,
  MessageCircle,
} from 'lucide-react';
import { getWhatsAppUrl } from '../data/businessConfig';

export interface MaterialLayer {
  id: string;
  name: string;
  nominalThickness: string;
  chemicalFormula: string;
  colorHex: number;
  roughness: number;
  metalness: number;
  opacity: number;
  transparent?: boolean;
  wireframe?: boolean;
  boxDimensions: [number, number, number]; // width, height, depth
  description: string;
  engineeringRole: string;
  labSpec: string;
  keyMetric: { label: string; value: string };
}

export interface EngineeredMaterial {
  id: string;
  name: string;
  category: string;
  tagline: string;
  overallThickness: string;
  density: string;
  waterAbsorption: string;
  fireRating: string;
  acousticDamping: string;
  monsoonProofFactor: string;
  layers: MaterialLayer[];
  stressBenefits: {
    title: string;
    description: string;
    icon: 'droplet' | 'shield' | 'flame' | 'sound';
  }[];
}

const ENGINEERED_MATERIALS: EngineeredMaterial[] = [
  {
    id: 'spc-flooring',
    name: 'SPC Rigid Core Planks',
    category: 'Flooring Technology',
    tagline: 'Stone Plastic Composite 6-Layer Interlocking Micro-Calcite Plank',
    overallThickness: '6.50 mm (4.5mm core + 0.55mm wear + 1.5mm IXPE)',
    density: '2,050 kg/m³',
    waterAbsorption: '0.00% (Submersion Safe)',
    fireRating: 'Class B1-s1 Flame Retardant',
    acousticDamping: 'ΔLw = 21 dB Noise Reduction',
    monsoonProofFactor: '100% Zero Swell in 98% RH',
    layers: [
      {
        id: 'spc-uv',
        name: 'Super-Guard™ UV Ceramic 9H Shield',
        nominalThickness: '0.05 mm',
        chemicalFormula: 'Al₂O₃ Nano-Ceramic Polyurethane Matrix',
        colorHex: 0xf1f5f9,
        roughness: 0.12,
        metalness: 0.15,
        opacity: 0.85,
        transparent: true,
        boxDimensions: [4.6, 0.14, 2.6],
        description: 'Dual UV-cured acrylic polyurethane enriched with microscopic aluminum oxide beads.',
        engineeringRole: 'Impenetrable barrier against micro-scratches, sun fading, chemical spills, and stain absorption.',
        labSpec: 'Taber Abrasion > 6,000 cycles without gloss loss',
        keyMetric: { label: 'Scratch Hardness', value: '9H Pencil Grade' },
      },
      {
        id: 'spc-wear',
        name: '0.55mm Virgin Commercial Wear Layer',
        nominalThickness: '0.55 mm',
        chemicalFormula: '100% Virgin High-Clarity Polyvinyl Chloride',
        colorHex: 0xe2e8f0,
        roughness: 0.22,
        metalness: 0.05,
        opacity: 0.9,
        transparent: true,
        boxDimensions: [4.6, 0.28, 2.6],
        description: 'Heavy-duty transparent protective stratum engineered for high-traffic hotel lobbies and retail stores.',
        engineeringRole: 'Protects photographic film from chair castors, high-heel indentations, and abrasive grit.',
        labSpec: 'EN 660-2 Group T highest wear resistance classification',
        keyMetric: { label: 'Wear Class', value: 'Class 34 (Very Heavy Commercial)' },
      },
      {
        id: 'spc-film',
        name: 'Ultra-HD 3D Synchronized Oak Film',
        nominalThickness: '0.10 mm',
        chemicalFormula: 'UV-Stabilized Gravure Pigment on PVC Substrate',
        colorHex: 0xd97706,
        roughness: 0.55,
        metalness: 0.0,
        opacity: 1.0,
        boxDimensions: [4.6, 0.18, 2.6],
        description: 'Laser-scanned natural European oak grain with synchronized embossed register (EIR) wood pore textures.',
        engineeringRole: 'Delivers authentic natural timber warmth without the rot, expansion, or termite vulnerability of wood.',
        labSpec: 'Color Fastness to Artificial Light ≥ Grade 6 (ISO 105-B02)',
        keyMetric: { label: 'Visual Clarity', value: 'Ultra-HD 1200 DPI' },
      },
      {
        id: 'spc-core',
        name: 'Micro-Calcite Limestone Polymer Rigid Core',
        nominalThickness: '4.50 mm',
        chemicalFormula: '70% Pure CaCO₃ Limestone + 30% Virgin Polymer Matrix',
        colorHex: 0x94a3b8,
        roughness: 0.65,
        metalness: 0.12,
        opacity: 1.0,
        boxDimensions: [4.6, 0.95, 2.6],
        description: 'Dense mineral-polymer composite extruded under extreme thermal compression.',
        engineeringRole: 'Structural foundation providing zero dimensional expansion, thermal stability, and indentation resistance.',
        labSpec: 'Residual Indentation ≤ 0.05 mm under 500 kg static load',
        keyMetric: { label: 'Dimensional Stability', value: '≤ 0.08% Swelling' },
      },
      {
        id: 'spc-click',
        name: 'German Unilin™ Tongue & Groove Joint',
        nominalThickness: 'Milled Edge',
        chemicalFormula: 'Integral Precision CNC Milled Profile',
        colorHex: 0x64748b,
        roughness: 0.45,
        metalness: 0.2,
        opacity: 1.0,
        boxDimensions: [4.8, 0.35, 2.7],
        description: 'Patented micro-engineered interlocking mechanical joint.',
        engineeringRole: 'Locks planks seamlessly without smelly chemical adhesives, creating a watertight capillary seal.',
        labSpec: 'Tensile Joint Locking Strength > 2.5 kN/m',
        keyMetric: { label: 'Locking Pull Strength', value: '450 kg/m Force' },
      },
      {
        id: 'spc-ixpe',
        name: 'Anti-Microbial IXPE Acoustic Underlayment',
        nominalThickness: '1.50 mm',
        chemicalFormula: 'Irradiated Cross-Linked Closed-Cell Polyethylene',
        colorHex: 0x1e293b,
        roughness: 0.92,
        metalness: 0.0,
        opacity: 1.0,
        boxDimensions: [4.6, 0.45, 2.6],
        description: 'High-density closed-cell micro-foam backing pre-bonded to the bottom face.',
        engineeringRole: 'Dampens reverberation, absorbs subfloor micro-irregularities, and prevents rising dampness.',
        labSpec: 'Impact Sound Insulation EN ISO 717-2 ΔLw = 21 dB',
        keyMetric: { label: 'Acoustic Damping', value: '-21 dB Impact Drop' },
      },
    ],
    stressBenefits: [
      {
        title: 'Zero Hydro-Expansion',
        description: 'Unlike laminate or engineered wood, will not cup, crown, or swell even submerged under monsoon water.',
        icon: 'droplet',
      },
      {
        title: '100% Termite & Insect Proof',
        description: 'Contains zero organic food source for termites, borers, silverfish, or wood-decay fungi.',
        icon: 'shield',
      },
      {
        title: 'Self-Extinguishing B1 Fire Rating',
        description: 'Mineral limestone core acts as a natural flame retardant with low smoke toxicity.',
        icon: 'flame',
      },
      {
        title: 'Whisper-Quiet Step Comfort',
        description: 'Cross-linked IXPE underlayment eliminates that hollow click-clack noise of ordinary laminate.',
        icon: 'sound',
      },
    ],
  },
  {
    id: 'wpc-louver',
    name: 'Architectural WPC Fluted Louvers',
    category: 'Wall & Ceiling Systems',
    tagline: 'Deep 3D Architectural Ribs with Co-Extruded ASA Shield',
    overallThickness: '22.0 mm Rib Depth (160mm Module Width)',
    density: '1,380 kg/m³',
    waterAbsorption: '0.04% (Exterior Grade)',
    fireRating: 'Class B1 Flame Retardant',
    acousticDamping: 'Acoustic Diffusion & Deflection',
    monsoonProofFactor: 'Resistant to 100% Continuous Humidity',
    layers: [
      {
        id: 'louver-asa',
        name: 'ASA Co-Extruded All-Weather Armor',
        nominalThickness: '0.40 mm',
        chemicalFormula: 'Acrylonitrile Styrene Acrylate High-Tech Polymer',
        colorHex: 0xb45309,
        roughness: 0.28,
        metalness: 0.1,
        opacity: 0.95,
        boxDimensions: [4.7, 0.25, 2.7],
        description: 'Automotive-grade protective skin co-extruded under 220°C melt bonding.',
        engineeringRole: 'Shields against intense solar radiation, heavy acid rain, fungal growth, and color fading in Coorg hills.',
        labSpec: 'Delta-E < 1.0 after 3,000 hrs accelerated QUV weather testing',
        keyMetric: { label: 'UV Resistance', value: '15+ Years Fade Immune' },
      },
      {
        id: 'louver-ribs',
        name: '3D Tactile Architectural Timber Rib Shell',
        nominalThickness: '2.50 mm',
        chemicalFormula: 'High-Definition Extruded Fluted Geometry',
        colorHex: 0xd97706,
        roughness: 0.6,
        metalness: 0.05,
        opacity: 1.0,
        boxDimensions: [4.6, 0.55, 2.6],
        description: 'Deep 22mm vertical profile casting dramatic architectural shadow lines for feature walls.',
        engineeringRole: 'Creates luxurious spatial depth for TV entertainment backdrops, hotel reception walls, and headboards.',
        labSpec: 'Flexural Modulus > 2,800 MPa',
        keyMetric: { label: 'Profile Depth', value: '22 mm Bold Ribs' },
      },
      {
        id: 'louver-core',
        name: '60/35 Wood-Polymer Extrusion Matrix',
        nominalThickness: '16.0 mm',
        chemicalFormula: '60% Plantation Wood Fiber + 35% Virgin HDPE + 5% Coupling Agents',
        colorHex: 0x78350f,
        roughness: 0.75,
        metalness: 0.1,
        opacity: 1.0,
        boxDimensions: [4.6, 0.9, 2.6],
        description: 'Thermally fused polymer-lignin composite core with microscopic structural encapsulation.',
        engineeringRole: 'Gives the heft and workability of hardwood (can be cut, screwed, and routed with standard tools) with zero rotting.',
        labSpec: 'Modulus of Rupture (MOR) ≥ 32 MPa',
        keyMetric: { label: 'Density', value: '1.38 g/cm³ Solid' },
      },
      {
        id: 'louver-chambers',
        name: 'Acoustic & Thermal Tubular Cavities',
        nominalThickness: '6.0 mm Diameter',
        chemicalFormula: 'Longitudinal Honeycomb Air Reservoirs',
        colorHex: 0x475569,
        roughness: 0.8,
        metalness: 0.05,
        opacity: 0.95,
        boxDimensions: [4.5, 0.45, 2.5],
        description: 'Parallel extruded hollow air voids spanning the entire length of the louver panel.',
        engineeringRole: 'Reduces structural dead load by 35% while creating an acoustic resonance trap that absorbs indoor echoes.',
        labSpec: 'NRC (Noise Reduction Coefficient) = 0.45 (Back-insulated)',
        keyMetric: { label: 'Weight Reduction', value: '35% Lighter Dead-Load' },
      },
      {
        id: 'louver-fastener',
        name: 'Concealed SS 304 Mechanical Fastener Flange',
        nominalThickness: '2.0 mm Cleat Slot',
        chemicalFormula: 'Interlocking Tongue-and-Groove Mechanical Shiplap',
        colorHex: 0x334155,
        roughness: 0.4,
        metalness: 0.35,
        opacity: 1.0,
        boxDimensions: [4.7, 0.3, 2.7],
        description: 'Engineered hidden screw-channel flange enabling totally fastener-free visible surfaces.',
        engineeringRole: 'Locks each subsequent panel securely to metal battens or plywood sub-frames without ugly surface screws.',
        labSpec: 'Wind uplift resistance > 2.2 kPa (Exterior approved)',
        keyMetric: { label: 'Installation', value: '100% Invisible Clips' },
      },
    ],
    stressBenefits: [
      {
        title: 'Coorg Monsoon Weatherproof',
        description: 'Never twists, bows, or separates under prolonged hill station dampness and persistent monsoons.',
        icon: 'droplet',
      },
      {
        title: 'Borer & Dry-Rot Immune',
        description: 'Polymer encapsulation prevents wood-boring larvae from digesting the internal fibers.',
        icon: 'shield',
      },
      {
        title: 'Acoustic Sound Diffusion',
        description: 'Ribbed geometric surface scatters unwanted flutter echoes in home theatres and boardrooms.',
        icon: 'sound',
      },
      {
        title: 'Class B1 Flame Barrier',
        description: 'Self-extinguishes instantly when an ignition flame is removed with zero burning droplets.',
        icon: 'flame',
      },
    ],
  },
  {
    id: 'pvc-marble',
    name: 'UV High-Gloss PVC Marble Sheets',
    category: 'Decorative Slabs',
    tagline: 'Lightweight Engineered Calacatta Stone Slab for Luxury Feature Walls',
    overallThickness: '3.00 mm Standard (8ft x 4ft Seamless Slabs)',
    density: '1,950 kg/m³',
    waterAbsorption: '0.00% (Impermeable)',
    fireRating: 'Class B1 Fire Safe',
    acousticDamping: 'Solid Stone Mass Barrier',
    monsoonProofFactor: '100% Resistant to Seepage & Efflorescence',
    layers: [
      {
        id: 'marble-uv',
        name: 'Dual UV-Cured Polyurethane Optical Mirror Coat',
        nominalThickness: '0.15 mm',
        chemicalFormula: '9H Liquid Crystal UV-Cured Acrylic Polyurethane',
        colorHex: 0xffffff,
        roughness: 0.05,
        metalness: 0.25,
        opacity: 0.85,
        transparent: true,
        boxDimensions: [4.6, 0.15, 2.6],
        description: 'Diamond-clarity top coat cured under high-intensity ultraviolet irradiation in cleanroom conditions.',
        engineeringRole: 'Produces genuine Italian marble high-gloss reflection while resisting hot oil, turmeric, markers, and scratches.',
        labSpec: 'Specular Gloss @ 60° > 95 GU (Mirror Finish)',
        keyMetric: { label: 'Gloss Level', value: '> 95 GU Mirror Glaze' },
      },
      {
        id: 'marble-print',
        name: 'Calacatta Gold 12-Pass Nano-Pigment Print',
        nominalThickness: '0.08 mm',
        chemicalFormula: 'Mineral Oxide Micro-Pigment Ink Matrix',
        colorHex: 0xfef3c7,
        roughness: 0.2,
        metalness: 0.05,
        opacity: 1.0,
        boxDimensions: [4.6, 0.18, 2.6],
        description: 'Photorealistic vein reproduction captured from natural Italian Carrara and Calacatta stone quarries.',
        engineeringRole: 'Provides flawless bookmatched patterns across large living room walls at 1/10th the cost and weight of real marble.',
        labSpec: 'Color Delta-E < 0.5 across batches',
        keyMetric: { label: 'Stone Realism', value: 'Continuous Bookmatched Veins' },
      },
      {
        id: 'marble-core',
        name: 'Micro-Calcite Dense Stone-Polymer Substrate',
        nominalThickness: '2.65 mm',
        chemicalFormula: '65% Micronized Calcite Stone Powder + 35% Stabilized PVC',
        colorHex: 0xe5e7eb,
        roughness: 0.5,
        metalness: 0.1,
        opacity: 1.0,
        boxDimensions: [4.6, 0.8, 2.6],
        description: 'Rigid composite sheet engineered to bridge wall plaster imperfections.',
        engineeringRole: 'High tensile flexural strength allows the sheet to curve around columns or corners without cracking.',
        labSpec: 'Bending Strength ≥ 28 MPa, Shore D Hardness 82',
        keyMetric: { label: 'Flexural Strength', value: 'Flexible & Fracture-Free' },
      },
      {
        id: 'marble-barrier',
        name: 'Hydrophobic Moisture-Stop Vapor Retarder',
        nominalThickness: '0.10 mm',
        chemicalFormula: 'Closed-Cell Polymer Hydrophobic Sealer',
        colorHex: 0x94a3b8,
        roughness: 0.6,
        metalness: 0.05,
        opacity: 1.0,
        boxDimensions: [4.6, 0.22, 2.6],
        description: 'Hermetic barrier on the reverse face preventing sub-wall dampness.',
        engineeringRole: 'Stops rising saltpeter, wall efflorescence, and moisture stains from ever showing through the marble face.',
        labSpec: 'Water Vapor Permeability < 0.01 Perms',
        keyMetric: { label: 'Vapor Retarder', value: 'Zero Seepage Transfer' },
      },
      {
        id: 'marble-grip',
        name: 'Cross-Hatch High-Tack Polymer Anchor Backing',
        nominalThickness: '0.05 mm',
        chemicalFormula: 'Mechanical Keying Grooves for Adhesive Adhesion',
        colorHex: 0x475569,
        roughness: 0.85,
        metalness: 0.1,
        opacity: 1.0,
        boxDimensions: [4.6, 0.25, 2.6],
        description: 'Micro-textured reverse face pre-treated for direct adhesive bonding.',
        engineeringRole: 'Creates an inseparable mechanical key with neutral cure silicone or MS polymer adhesives on raw cement.',
        labSpec: 'Adhesion Shear Strength > 1.8 MPa',
        keyMetric: { label: 'Bonding Strength', value: 'Permanent Wall Lock' },
      },
    ],
    stressBenefits: [
      {
        title: 'Zero Wall Moisture Staining',
        description: 'Blocks dampness, salt efflorescence, and peeling paint commonly experienced on coastal and Kodagu walls.',
        icon: 'droplet',
      },
      {
        title: '1/10th the Weight of Real Stone',
        description: 'An 8x4 sheet weighs only ~18 kg compared to 150 kg for real marble, putting zero dead load on building frames.',
        icon: 'shield',
      },
      {
        title: 'Stain & Turmeric Proof',
        description: 'Dual UV top glaze repels tough Indian kitchen spices, red wine, coffee, and chemicals with a simple wipe.',
        icon: 'flame',
      },
      {
        title: 'Fast Glue-Up Installation',
        description: 'Installs in hours with silicone adhesive directly over existing tiles or bare plaster without noisy chipping.',
        icon: 'sound',
      },
    ],
  },
  {
    id: 'wpc-door',
    name: 'Solid Extruded WPC Doors & Chaukats',
    category: 'Door Joinery',
    tagline: 'High-Density 100% Termite-Proof Plywood & Timber Replacement',
    overallThickness: '30 mm - 35 mm Solid Extrusion',
    density: '0.65 g/cm³ - 0.70 g/cm³',
    waterAbsorption: '0.02% (Submersion Safe)',
    fireRating: 'Class B1 Self-Extinguishing',
    acousticDamping: 'Solid Sound Insulation',
    monsoonProofFactor: 'Zero Swell or Jam in Rainy Season',
    layers: [
      {
        id: 'door-skin',
        name: 'Smooth Polymer High-Impact Armor Skin',
        nominalThickness: '1.80 mm',
        chemicalFormula: 'Co-Extruded Paintable Virgin Polymer Shell',
        colorHex: 0xfde047,
        roughness: 0.35,
        metalness: 0.1,
        opacity: 1.0,
        boxDimensions: [4.6, 0.3, 2.6],
        description: 'Ultra-smooth external casing that accepts PU paints, laminates, or direct wood veneers.',
        engineeringRole: 'Protects door corners and faces from heavy impacts, baggage scuffs, and daily friction.',
        labSpec: 'Impact Resistance: 50 kg sandbag drop with zero rupture',
        keyMetric: { label: 'Surface Toughness', value: 'High-Impact Armor' },
      },
      {
        id: 'door-core',
        name: '0.65 g/cm³ High-Density Solid Extruded Core',
        nominalThickness: '22.0 mm',
        chemicalFormula: 'Pure Wood Flour + Virgin Polyvinyl Fused Matrix',
        colorHex: 0xd97706,
        roughness: 0.7,
        metalness: 0.05,
        opacity: 1.0,
        boxDimensions: [4.6, 1.1, 2.6],
        description: 'Continuous solid extruded slab free from voids, internal hollows, or weak filler cores.',
        engineeringRole: 'Replaces conventional flush doors and plywood doors that warp, expand, and stick during monsoons.',
        labSpec: 'Screw Holding Power: Edge > 1,800 N, Face > 2,600 N',
        keyMetric: { label: 'Screw Retention', value: '> 2,600 N Holding' },
      },
      {
        id: 'door-ribs',
        name: 'Internal Longitudinal Anti-Warp Stabilization Web',
        nominalThickness: '3.5 mm Webbing',
        chemicalFormula: 'Integrated Directional Reinforcement Channels',
        colorHex: 0xb45309,
        roughness: 0.6,
        metalness: 0.15,
        opacity: 1.0,
        boxDimensions: [4.5, 0.5, 2.5],
        description: 'Internal structural web matrix engineered to counter torsional twisting forces.',
        engineeringRole: 'Keeps doors 100% true and plumb year after year, guaranteeing the latch never jams during rainy seasons.',
        labSpec: 'Warp Distortion < 1.0 mm across 2.1 m door height',
        keyMetric: { label: 'Warp Tolerance', value: 'Zero Seasonal Jamming' },
      },
      {
        id: 'door-hardware',
        name: 'Reinforced Hardware & Mortise Lock Anchor Zone',
        nominalThickness: 'Solid Perimeter',
        chemicalFormula: 'High-Density Compression Hardened Rails',
        colorHex: 0x64748b,
        roughness: 0.45,
        metalness: 0.3,
        opacity: 1.0,
        boxDimensions: [4.7, 0.4, 2.7],
        description: 'Hardened edge rails engineered for heavy stainless steel architectural mortise locks and ball-bearing hinges.',
        engineeringRole: 'Prevents hinge sag and screw stripping under heavy hotel or commercial resort cycle usage.',
        labSpec: 'Cycle Test > 100,000 door open/close operations',
        keyMetric: { label: 'Duty Cycle', value: '100,000+ Cycles' },
      },
      {
        id: 'door-gasket',
        name: 'Co-Extruded EPDM Acoustic & Monsoon Weatherstrip',
        nominalThickness: '3.0 mm Cavity',
        chemicalFormula: 'Synthetic Ethylene Propylene Diene Monomer Rubber',
        colorHex: 0x0f172a,
        roughness: 0.85,
        metalness: 0.0,
        opacity: 1.0,
        boxDimensions: [4.6, 0.35, 2.6],
        description: 'Continuous perimeter chaukat gasket channel.',
        engineeringRole: 'Seals bathroom smells, air-conditioning leaks, rainwater splash, and loud corridor noises.',
        labSpec: 'Air Infiltration < 0.1 m³/(h·m)',
        keyMetric: { label: 'Weather Seal', value: 'Acoustic Draft Stop' },
      },
    ],
    stressBenefits: [
      {
        title: 'Zero Swelling in Rainy Season',
        description: 'Does not swell, expand, or stick in door frames when humidity reaches 100% in Coorg and Western Ghats.',
        icon: 'droplet',
      },
      {
        title: 'Complete Termite Immunity',
        description: 'Wood borers and white ants cannot survive in or digest the polymer composite matrix.',
        icon: 'shield',
      },
      {
        title: '100% Washable & Cleanable',
        description: 'Can be washed directly with water and detergent without fear of peeling or core rot.',
        icon: 'flame',
      },
      {
        title: 'High Screw Holding Power',
        description: 'Holds heavy SS 304 mortise locks and brass handles securely without requiring wooden batten inserts.',
        icon: 'sound',
      },
    ],
  },
];

interface EngineeringAnatomyProps {
  onOpenEnquiryModal: (productName?: string) => void;
}

export const EngineeringAnatomy: React.FC<EngineeringAnatomyProps> = ({
  onOpenEnquiryModal,
}) => {
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>('spc-flooring');
  const [explosionDistance, setExplosionDistance] = useState<number>(0.65); // 0 to 1
  const [isAutoAnimating, setIsAutoAnimating] = useState<boolean>(true);
  const [selectedLayerIndex, setSelectedLayerIndex] = useState<number>(0);
  const [renderMode, setRenderMode] = useState<'solid' | 'wireframe' | 'xray'>('solid');
  const [activeStressTest, setActiveStressTest] = useState<'none' | 'monsoon' | 'termite' | 'scratch'>('none');

  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animFrameIdRef = useRef<number | null>(null);
  const layerMeshesRef = useRef<THREE.Mesh[]>([]);
  const edgeLinesRef = useRef<THREE.LineSegments[]>([]);
  const connectorLinesRef = useRef<THREE.Line[]>([]);
  const particlesRef = useRef<THREE.Points | null>(null);
  const autoAnimTimeRef = useRef<number>(0);

  const activeMaterial =
    ENGINEERED_MATERIALS.find((m) => m.id === selectedMaterialId) ||
    ENGINEERED_MATERIALS[0];

  const activeLayer = activeMaterial.layers[selectedLayerIndex] || activeMaterial.layers[0];

  // Helper to trigger WhatsApp with technical inquiry
  const handleWhatsAppConsult = (matName: string, layerName: string) => {
    const text = `Hi Kshiti Enterprises! I was exploring the interactive 3D Engineering Anatomy for ${matName} (specifically the "${layerName}" layer). Could you share technical data sheets and price quotes for Kudlur/Kushalnagar?`;
    const url = getWhatsAppUrl(text);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Build and configure Three.js scene
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Dimensions
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x0a0f1d); // Deep dark engineering blueprint graphite

    // Add soft grid floor
    const grid = new THREE.GridHelper(18, 24, 0xea580c, 0x1e293b);
    grid.position.y = -3.2;
    scene.add(grid);

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(6.8, 4.8, 7.8);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;

    // Clear previous canvas
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // 4. Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 + 0.05; // Don't flip below grid
    controls.minDistance = 3.5;
    controls.maxDistance = 18;
    controls.target.set(0, 0, 0);
    controlsRef.current = controls;

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xfff7ed, 2.0); // Warm studio key
    dirLight1.position.set(8, 12, 10);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xf97316, 1.2); // Warm orange accent rim light
    dirLight2.position.set(-8, 6, -6);
    scene.add(dirLight2);

    const blueFill = new THREE.DirectionalLight(0x38bdf8, 0.8); // Cool engineering blueprint fill
    blueFill.position.set(0, -6, 8);
    scene.add(blueFill);

    // Responsive resize handler
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  // Re-build 3D Meshes whenever activeMaterial or renderMode changes
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    // Clean up previous layers
    layerMeshesRef.current.forEach((mesh) => {
      mesh.geometry.dispose();
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => m.dispose());
      } else {
        mesh.material.dispose();
      }
      scene.remove(mesh);
    });
    layerMeshesRef.current = [];

    edgeLinesRef.current.forEach((lines) => {
      lines.geometry.dispose();
      if (Array.isArray(lines.material)) {
        lines.material.forEach((m) => m.dispose());
      } else {
        lines.material.dispose();
      }
      scene.remove(lines);
    });
    edgeLinesRef.current = [];

    connectorLinesRef.current.forEach((line) => {
      line.geometry.dispose();
      (line.material as THREE.Material).dispose();
      scene.remove(line);
    });
    connectorLinesRef.current = [];

    if (particlesRef.current) {
      particlesRef.current.geometry.dispose();
      (particlesRef.current.material as THREE.Material).dispose();
      scene.remove(particlesRef.current);
      particlesRef.current = null;
    }

    // Build Meshes for each layer
    const totalLayers = activeMaterial.layers.length;
    const newMeshes: THREE.Mesh[] = [];
    const newEdgeLines: THREE.LineSegments[] = [];

    activeMaterial.layers.forEach((layer, idx) => {
      const [w, h, d] = layer.boxDimensions;
      const geom = new THREE.BoxGeometry(w, h, d, 2, 2, 2);

      // Material properties based on renderMode
      const isSelected = idx === selectedLayerIndex;
      let mat: THREE.Material;

      if (renderMode === 'wireframe') {
        mat = new THREE.MeshBasicMaterial({
          color: isSelected ? 0xf97316 : layer.colorHex,
          wireframe: true,
        });
      } else if (renderMode === 'xray') {
        mat = new THREE.MeshPhysicalMaterial({
          color: layer.colorHex,
          transparent: true,
          opacity: isSelected ? 0.8 : 0.35,
          roughness: 0.1,
          transmission: 0.6,
          ior: 1.4,
          wireframe: false,
        });
      } else {
        // Solid realistic PBR material
        mat = new THREE.MeshStandardMaterial({
          color: isSelected ? new THREE.Color(layer.colorHex).lerp(new THREE.Color(0xf97316), 0.25) : layer.colorHex,
          roughness: layer.roughness,
          metalness: layer.metalness,
          transparent: layer.transparent || false,
          opacity: layer.opacity || 1.0,
          emissive: isSelected ? 0xf97316 : 0x000000,
          emissiveIntensity: isSelected ? 0.35 : 0.0,
        });
      }

      const mesh = new THREE.Mesh(geom, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { layerIndex: idx, layerId: layer.id };

      // Edges for sharp engineering precision look
      const edgeGeom = new THREE.EdgesGeometry(geom, 25);
      const edgeMat = new THREE.LineBasicMaterial({
        color: isSelected ? 0xffedd5 : 0x38bdf8,
        transparent: true,
        opacity: isSelected ? 0.9 : 0.3,
        linewidth: 1,
      });
      const edgeLines = new THREE.LineSegments(edgeGeom, edgeMat);
      mesh.add(edgeLines);
      newEdgeLines.push(edgeLines);

      scene.add(mesh);
      newMeshes.push(mesh);
    });

    layerMeshesRef.current = newMeshes;
    edgeLinesRef.current = newEdgeLines;

    // Add connector laser lines (between layer 4 corners)
    const lineMat = new THREE.LineDashedMaterial({
      color: 0xf97316,
      dashSize: 0.15,
      gapSize: 0.1,
      transparent: true,
      opacity: 0.5,
    });

    const connectorGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(2.2, 2.0, 1.2),
      new THREE.Vector3(2.2, -2.0, 1.2),
    ]);
    const connector1 = new THREE.Line(connectorGeom, lineMat);
    connector1.computeLineDistances();
    scene.add(connector1);
    connectorLinesRef.current.push(connector1);

    const connectorGeom2 = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-2.2, 2.0, -1.2),
      new THREE.Vector3(-2.2, -2.0, -1.2),
    ]);
    const connector2 = new THREE.Line(connectorGeom2, lineMat);
    connector2.computeLineDistances();
    scene.add(connector2);
    connectorLinesRef.current.push(connector2);

    // If stress test is active, add dynamic particle effects
    if (activeStressTest === 'monsoon') {
      const particleCount = 200;
      const pGeom = new THREE.BufferGeometry();
      const pPositions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        pPositions[i * 3 + 0] = (Math.random() - 0.5) * 5;
        pPositions[i * 3 + 1] = Math.random() * 4 + 1;
        pPositions[i * 3 + 2] = (Math.random() - 0.5) * 3;
      }
      pGeom.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: 0.08,
        transparent: true,
        opacity: 0.75,
      });
      const points = new THREE.Points(pGeom, pMat);
      scene.add(points);
      particlesRef.current = points;
    }
  }, [activeMaterial, renderMode, selectedLayerIndex, activeStressTest]);

  // Click Raycaster for picking 3D layers directly in the canvas
  useEffect(() => {
    const container = containerRef.current;
    const camera = cameraRef.current;
    if (!container || !camera) return;

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(layerMeshesRef.current, false);

      if (intersects.length > 0) {
        const hit = intersects[0].object as THREE.Mesh;
        if (hit.userData && typeof hit.userData.layerIndex === 'number') {
          setSelectedLayerIndex(hit.userData.layerIndex);
          setIsAutoAnimating(false); // Pause auto so user can inspect
        }
      }
    };

    container.addEventListener('click', handleClick);
    return () => container.removeEventListener('click', handleClick);
  }, []);

  // Main Animation Loop
  useEffect(() => {
    let lastTime = performance.now();

    const animate = (time: number) => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      const delta = (time - lastTime) / 1000;
      lastTime = time;

      // Update OrbitControls
      if (controlsRef.current) {
        controlsRef.current.update();
      }

      // Auto-explosion pulse animation when enabled
      let currentExplosion = explosionDistance;
      if (isAutoAnimating) {
        autoAnimTimeRef.current += delta * 0.75;
        // Smooth sine wave easing between 0.15 and 0.95
        currentExplosion = 0.55 + Math.sin(autoAnimTimeRef.current) * 0.4;
      }

      // Position the layer meshes based on explosion distance
      const meshes = layerMeshesRef.current;
      const count = meshes.length;
      if (count > 0) {
        const totalStackHeight = activeMaterial.layers.reduce(
          (sum, l) => sum + l.boxDimensions[1],
          0
        );

        // Gap spacing scales directly with currentExplosion
        const gapSpacing = currentExplosion * 0.95; // Spacing in world units

        // Compute cumulative Y offsets
        let currentY = (totalStackHeight + (count - 1) * gapSpacing) / 2;

        meshes.forEach((mesh, idx) => {
          const lHeight = activeMaterial.layers[idx].boxDimensions[1];
          currentY -= lHeight / 2;
          mesh.position.y = currentY;

          // Slight hover micro-float for currently selected layer
          if (idx === selectedLayerIndex) {
            mesh.position.y += Math.sin(time * 0.003) * 0.04;
          }

          currentY -= lHeight / 2 + gapSpacing;
        });
      }

      // Animate monsoon rain particles if active
      if (particlesRef.current) {
        const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < positions.length; i += 3) {
          positions[i + 1] -= delta * 5.0;
          if (positions[i + 1] < -2.5) {
            positions[i + 1] = 4.0;
          }
        }
        particlesRef.current.geometry.attributes.position.needsUpdate = true;
      }

      // Render scene
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animFrameIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [activeMaterial, explosionDistance, isAutoAnimating, selectedLayerIndex]);

  // Reset camera view angle
  const handleResetCamera = useCallback(() => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.set(6.8, 4.8, 7.8);
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
  }, []);

  return (
    <section
      id="anatomy"
      className="relative py-16 lg:py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden"
    >
      {/* Background glow gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold tracking-wider uppercase mb-3">
              <Activity className="w-3.5 h-3.5 text-orange-400" />
              <span>Interactive Motion Graphics</span>
              <span className="text-orange-500/40">|</span>
              <span className="text-white font-medium">Engineering Anatomy</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display">
              Exploded Material Anatomy.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-rose-400 mt-1">
                Deconstruct Every Engineered Layer.
              </span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-2xl">
              Inspect how high-calcite mineral cores, co-extruded ASA armor, and acoustic IXPE sub-layers
              outperform traditional timber and plywood against Karnataka's extreme monsoon humidity and pests.
            </p>
          </div>

          {/* Quick Technical Summary Chips */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs">
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Water Swelling</span>
              <span className="text-emerald-400 font-bold text-sm">0.00% Immersible</span>
            </div>
            <div className="px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs">
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Fire Resistance</span>
              <span className="text-amber-400 font-bold text-sm">Class B1 Flame Stop</span>
            </div>
            <div className="px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs">
              <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Termite Barrier</span>
              <span className="text-rose-400 font-bold text-sm">100% Synthetic Immuno</span>
            </div>
          </div>
        </div>

        {/* Material Selection Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 mb-8">
          {ENGINEERED_MATERIALS.map((mat) => {
            const isCurrent = mat.id === selectedMaterialId;
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => {
                  setSelectedMaterialId(mat.id);
                  setSelectedLayerIndex(0);
                  handleResetCamera();
                }}
                className={`relative p-3.5 sm:p-4 rounded-2xl text-left transition-all duration-300 border focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                  isCurrent
                    ? 'bg-gradient-to-br from-orange-500/20 via-slate-800 to-slate-900 border-orange-500/60 shadow-lg shadow-orange-500/10 ring-1 ring-orange-500/30'
                    : 'bg-slate-900/60 hover:bg-slate-800/80 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[11px] font-bold uppercase tracking-wider ${isCurrent ? 'text-orange-400' : 'text-slate-400'}`}>
                    {mat.category}
                  </span>
                  {isCurrent && <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />}
                </div>
                <div className={`text-sm sm:text-base font-bold ${isCurrent ? 'text-white' : 'text-slate-300'}`}>
                  {mat.name}
                </div>
                <div className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                  {mat.layers.length} precision layers · {mat.overallThickness}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main 3D Workbench & Anatomy Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left / Top: Interactive 3D Exploding Canvas */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-4">
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-950/80 shadow-2xl">
              {/* Top HUD: Controls & Modes */}
              <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
                {/* 3D Orbit Tip */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/85 backdrop-blur-md border border-slate-700/60 text-xs text-slate-300 shadow-md pointer-events-auto">
                  <Sliders className="w-3.5 h-3.5 text-orange-400" />
                  <span className="font-medium">Drag to rotate 3D</span>
                  <span className="text-slate-600">·</span>
                  <span className="text-slate-400 text-[11px]">Click layer to inspect</span>
                </div>

                {/* View Mode Buttons (Solid, X-Ray, Wireframe) */}
                <div className="flex items-center gap-1.5 p-1 rounded-full bg-slate-900/85 backdrop-blur-md border border-slate-700/60 shadow-md pointer-events-auto">
                  {(['solid', 'xray', 'wireframe'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setRenderMode(mode)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-full capitalize transition-all ${
                        renderMode === mode
                          ? 'bg-orange-500 text-white shadow-xs'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleResetCamera}
                    title="Reset 3D camera angle"
                    className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* The Three.js WebGL Container */}
              <div
                ref={containerRef}
                className="w-full h-[400px] sm:h-[480px] lg:h-[540px] cursor-grab active:cursor-grabbing focus:outline-none"
                tabIndex={0}
                aria-label="3D Interactive Material Anatomy Canvas"
              />

              {/* Floating Layer Tag Indicator */}
              <div className="absolute top-16 left-4 z-20 pointer-events-none">
                <div className="px-3.5 py-2 rounded-xl bg-slate-900/90 backdrop-blur-md border border-orange-500/40 shadow-xl max-w-xs">
                  <span className="text-[10px] font-mono text-orange-400 uppercase tracking-widest block">
                    Layer {selectedLayerIndex + 1} of {activeMaterial.layers.length}
                  </span>
                  <div className="text-xs font-bold text-white truncate">
                    {activeLayer.name}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Nominal Thickness: {activeLayer.nominalThickness}
                  </div>
                </div>
              </div>

              {/* Bottom HUD: Explosion Slider & Auto-Play */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-800 shadow-xl pointer-events-auto">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setIsAutoAnimating((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                      isAutoAnimating
                        ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {isAutoAnimating ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Auto-Explode ON</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>Auto-Explode</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsAutoAnimating(false);
                      setExplosionDistance((prev) => (prev > 0.5 ? 0.0 : 0.85));
                    }}
                    className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded hover:bg-slate-800 transition-colors"
                  >
                    {explosionDistance > 0.5 ? 'Snap to Assembled' : 'Snap to Exploded'}
                  </button>
                </div>

                {/* Explosion Slider */}
                <div className="flex items-center gap-3 w-full sm:w-64">
                  <span className="text-[11px] font-mono text-slate-400 shrink-0">Explode</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={explosionDistance}
                    onChange={(e) => {
                      setIsAutoAnimating(false);
                      setExplosionDistance(parseFloat(e.target.value));
                    }}
                    className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
                    aria-label="Material Explosion Separation Distance"
                  />
                  <span className="text-[11px] font-mono text-orange-400 shrink-0 w-9 text-right">
                    {Math.round(explosionDistance * 100)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Environmental Stress Simulator Bar */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-orange-400" />
                <span className="text-xs font-bold text-slate-200">Environmental Stress Simulation:</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'none', label: 'Standard Air', icon: Sparkles },
                  { id: 'monsoon', label: 'Monsoon Flood (100% RH)', icon: Droplets },
                  { id: 'termite', label: 'Termite Infiltration', icon: ShieldCheck },
                  { id: 'scratch', label: 'Heavy Impact / Scratch', icon: Flame },
                ].map((test) => {
                  const Icon = test.icon;
                  const isActive = activeStressTest === test.id;
                  return (
                    <button
                      key={test.id}
                      type="button"
                      onClick={() => setActiveStressTest(test.id as any)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-orange-500 to-rose-600 text-white shadow-sm font-semibold'
                          : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{test.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right / Bottom: Deep Engineering Anatomy Dissection Card */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-5">
            {/* Active Selected Layer Deep Dive Card */}
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-mono font-bold uppercase tracking-wider">
                  Stratum {selectedLayerIndex + 1} of {activeMaterial.layers.length}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {activeLayer.nominalThickness}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 font-display">
                {activeLayer.name}
              </h3>
              <p className="text-xs font-mono text-orange-300/80 mb-4">
                {activeLayer.chemicalFormula}
              </p>

              <div className="space-y-3.5 text-xs text-slate-300 mb-6">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Engineering Composition:
                  </span>
                  <p className="leading-relaxed bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                    {activeLayer.description}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Functional Protection Role:
                  </span>
                  <p className="leading-relaxed text-slate-200">
                    {activeLayer.engineeringRole}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block uppercase font-mono">
                      {activeLayer.keyMetric.label}
                    </span>
                    <span className="text-xs font-bold text-orange-400">
                      {activeLayer.keyMetric.value}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block uppercase font-mono">
                      Lab Standard
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-400 line-clamp-1">
                      {activeLayer.labSpec}
                    </span>
                  </div>
                </div>
              </div>

              {/* Call to action buttons */}
              <div className="flex flex-col gap-2.5 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => onOpenEnquiryModal(`${activeMaterial.name} (Anatomy: ${activeLayer.name})`)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wide text-white bg-gradient-to-r from-orange-600 to-rose-600 hover:from-orange-500 hover:to-rose-500 shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>Request Engineering Sample Box</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleWhatsAppConsult(activeMaterial.name, activeLayer.name)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 hover:bg-emerald-900/40 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Consult Materials Engineer on WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Layer Navigation Quick Selector */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
                All Engineered Strata:
              </span>
              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {activeMaterial.layers.map((layer, idx) => {
                  const isSel = idx === selectedLayerIndex;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => {
                        setSelectedLayerIndex(idx);
                        setIsAutoAnimating(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-left text-xs transition-colors ${
                        isSel
                          ? 'bg-orange-500/20 border border-orange-500/50 text-white font-semibold'
                          : 'hover:bg-slate-800/80 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono shrink-0 ${
                          isSel ? 'bg-orange-500 text-white font-bold' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {idx + 1}
                        </span>
                        <span className="truncate">{layer.name}</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 shrink-0 ml-2">
                        {layer.nominalThickness}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Performance Pillars Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {activeMaterial.stressBenefits.map((benefit, i) => (
                <div key={i} className="p-3 rounded-2xl bg-slate-900/50 border border-slate-800/80">
                  <div className="text-xs font-bold text-slate-200 mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{benefit.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-tight">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
