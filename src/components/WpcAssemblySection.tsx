import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  RotateCcw,
  Scissors,
  Layers,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Box,
  Compass,
  CheckCircle2,
} from 'lucide-react';

interface WpcAssemblySectionProps {
  onOpenEnquiryModal: (topic?: string) => void;
}

interface LayerPart {
  name: string;
  short: string;
  sw: string;
  text: string;
  specs: [string, string][];
}

interface AssemblyModeConfig {
  key: 'deck' | 'wall';
  label: string;
  badge: string;
  title: string;
  subtitle: string;
  strip: [string, string][];
  parts: LayerPart[];
  overview: {
    name: string;
    text: string;
    specs: [string, string][];
  };
  cutNote: string;
  cutBadge: (sel: number) => string;
}

const DECK_PARTS: LayerPart[] = [
  {
    name: 'Compacted Gravel Foundation',
    short: '100 mm bed',
    sw: '#77716a',
    text: 'Graded crushed stone bed underlying the subframe. Facilitates rapid water drainage away from footings and delivers a stable, non-settling ground foundation.',
    specs: [
      ['Sub-base Material', '20–40 mm non-reactive crushed stone'],
      ['Compacted Depth', '100 mm minimum, mechanically compacted'],
      ['Drainage Gradient', '1–2% continuous slope away from building foundation'],
    ],
  },
  {
    name: 'Adjustable Self-Leveling Pedestals',
    short: '12 heavy-duty supports',
    sw: '#3d3f42',
    text: 'Engineered polymer pedestals with threaded stems that elevate the subframe. Allows millimeter-precision leveling across uneven slabs or slopes without packing shims.',
    specs: [
      ['Array Configuration', '12 points (3 under each structural joist)'],
      ['Adjustment Mechanism', 'Bidirectional threaded stem with locking ring'],
      ['Footprint Discs', 'Wide 200mm base distributes load across gravel/slab'],
    ],
  },
  {
    name: 'Extruded Hollow Structural Joists',
    short: '50 × 40 mm profile',
    sw: '#b9bcc0',
    text: 'Heavy-gauge hollow aluminium or composite support beams spanning between pedestals. Rigid structural backbone resisting deflection under dynamic pedestrian loads.',
    specs: [
      ['Cross Section', '50 × 40 mm hollow rectangular chamber'],
      ['Alloy / Material', 'Architectural grade aluminium or high-density WPC'],
      ['Center Spacing', '300–350 mm on-center for residential & resort decks'],
    ],
  },
  {
    name: 'Waterproof Acoustic Joist Tape',
    short: '30 mm protective strip',
    sw: '#2b2d30',
    text: 'High-tack butyl rubber tape applied across the joist top flanges. Shields the subframe from moisture penetration and silences acoustic creaking between surfaces.',
    specs: [
      ['Width & Placement', '30 mm width centered on top joist flange'],
      ['Compound', 'Self-healing butyl elastomer backing'],
      ['Primary Function', 'Impermeable moisture barrier & acoustic dampener'],
    ],
  },
  {
    name: 'Concealed T-Clips System',
    short: '12 engineered clips',
    sw: '#4b4f55',
    text: 'Flanged clips seating inside the lateral grooves of adjacent WPC planks. Locks boards securely down with zero surface penetration or exposed screw heads.',
    specs: [
      ['Clip Geometry', 'T-bar design: base plate, expansion stem, dual flanges'],
      ['Expansion Spacing', 'Fixed 6 mm calibrated thermal expansion gap'],
      ['Fastener Standard', 'Marine-grade 304/316 stainless steel hardware'],
    ],
  },
  {
    name: 'Stainless Steel Fastener Screws',
    short: '24 corrosion-resistant screws',
    sw: '#d0d2d6',
    text: 'Countersunk stainless steel screws securing each clip into the joist chamber through the tape. Rustproof resistance designed for Karnataka monsoon humidity.',
    specs: [
      ['Quantity', '24 screws (2 anchors per concealed clip)'],
      ['Grade', 'A2 / 304 corrosion-proof stainless steel'],
      ['Anchorage Depth', 'Full penetration into reinforced joist wall'],
    ],
  },
  {
    name: 'Hollow Core WPC Decking Boards',
    short: '140 × 25 mm × 4 boards',
    sw: 'board',
    text: 'Wood polymer composite decking extruded with 3 anti-deformation chambers. Top surface features 13 micro-grooves for high slip resistance and moisture run-off.',
    specs: [
      ['Dimensions', '140 mm width × 25 mm thickness, 3 chamber core'],
      ['Tread Pattern', '13-rib traction texture, reversible with woodgrain'],
      ['Submersion Rating', '100% moisture & water immersion immune'],
    ],
  },
  {
    name: 'Matching Perimeter Fascia Board',
    short: '600 × 45 × 8 mm trim',
    sw: 'board',
    text: 'Extruded edge finishing board concealing the perimeter subframe and raw board ends, creating a monolithic, luxury architectural edge.',
    specs: [
      ['Dimensions', '600 × 45 × 8 mm border profile'],
      ['Coverage', 'Full outer joist height and lateral plank ends'],
      ['Finish Harmonization', 'Direct color-match to surface deck boards'],
    ],
  },
  {
    name: 'Perimeter Fascia Fixings',
    short: '5 aligned stainless screws',
    sw: '#d0d2d6',
    text: 'Evenly spaced perimeter screws anchoring the fascia board into the exterior joist face with uniform spacing.',
    specs: [
      ['Screw Count', '5 fasteners at 125 mm calibrated center pitch'],
      ['Material', 'Grade 304 stainless steel with finished heads'],
      ['Substrate Anchorage', 'Directly fastened into outer support joist'],
    ],
  },
];

const WALL_PARTS: LayerPart[] = [
  {
    name: 'Structural Masonry Substrate',
    short: 'Brick, block, or concrete',
    sw: '#9a6b52',
    text: 'Sound structural exterior or interior wall forming the vertical load-bearing foundation for the ventilated cladding assembly.',
    specs: [
      ['Substrate Compatibility', 'Wire-cut brick, cement concrete blocks, or cast walls'],
      ['Pre-treatment', 'Dry, free of loose render or efflorescence'],
      ['Plumb Tolerance', 'Maximum 3mm deviation per 2m span for true cladding'],
    ],
  },
  {
    name: 'Vapour-Permeable Breather Membrane',
    short: 'Weatherproof sheet',
    sw: '#5d7f9a',
    text: 'Multi-layer breathable polymer sheet that blocks driving rain and wind while allowing indoor water vapor to escape from the masonry.',
    specs: [
      ['Permeability', 'High water vapour transmission, Class W1 water tight'],
      ['Overlap Standard', '100 mm shingle lap taped at horizontal seams'],
      ['Fixing Method', 'Mechanically fastened beneath vertical sub-battens'],
    ],
  },
  {
    name: 'Heavy-Duty Nylon Wall Anchors',
    short: '9 expansion plugs',
    sw: '#d9d2c3',
    text: 'High-tensile polyamide plugs inserted into drilled masonry holes to provide pull-out resistance under wind suction loads.',
    specs: [
      ['Quantity', '9 anchors (3 per vertical sub-batten)'],
      ['Plug Geometry', '10 × 60 mm ribbed expansion sleeve'],
      ['Tensile Capacity', 'Engineered to withstand external facade wind uplift'],
    ],
  },
  {
    name: 'Ventilated Hollow Support Battens',
    short: '3 × 40 × 25 mm battens',
    sw: '#b9bcc0',
    text: 'Vertical aluminium or composite battens creating an essential 25 mm ventilated drainage cavity between the cladding and masonry.',
    specs: [
      ['Section Profile', '40 × 25 mm hollow rectangular profile'],
      ['Cavity Depth', '25 mm continuous rear air circulation gap'],
      ['Sub-batten Pitch', '150 mm spacing shown; 300–400 mm on architectural sites'],
    ],
  },
  {
    name: 'Structural Batten Anchors',
    short: '9 high-torque screws',
    sw: '#d0d2d6',
    text: 'Corrosion-resistant steel screws passing through the battens and membrane into the nylon plugs to secure the framework flush to the wall.',
    specs: [
      ['Screw Spec', '5.5 × 70 mm heavy-gauge stainless or zinc coated'],
      ['Holding Force', 'Pulls batten firmly against membrane-lined masonry'],
      ['Durability', 'Monsoon-tested anti-rust coating'],
    ],
  },
  {
    name: 'Concealed Cladding Clips',
    short: '9 barbed clips',
    sw: '#4b4f55',
    text: 'Engineered hidden clips fixed to each batten. Barb teeth engage into the reverse channel of the WPC panel, preserving a pristine facade.',
    specs: [
      ['Configuration', '9 concealed clips (1 per panel per vertical batten)'],
      ['Retention Mechanism', 'Precision barb engaging rear extruded receiver lip'],
      ['Material', 'High-tensile UV-stabilized polymer or stainless steel'],
    ],
  },
  {
    name: 'Clip Retention Screws',
    short: '9 low-profile screws',
    sw: '#d0d2d6',
    text: 'Countersunk stainless fasteners locking each clip firmly against the front face of the hollow batten.',
    specs: [
      ['Fastener Spec', '3.5 × 16 mm stainless pan-head screws'],
      ['Driver Slot', 'Torx or cross-drive precision head'],
      ['Substrate Fix', 'Taps directly into hollow batten aluminum/WPC wall'],
    ],
  },
  {
    name: 'Interlocking Fluted WPC Wall Panels',
    short: '144 × 24 mm × 3 panels',
    sw: 'board',
    text: 'Tongue-and-groove composite architectural panels with 5 rhythmic flutes and 2 hollow insulation chambers for thermal barrier and light weight.',
    specs: [
      ['Profile Dimensions', '144 mm visible face × 24 mm depth, 2 chambers'],
      ['Jointing Geometry', 'Concealed interlocking tongue-and-groove edge'],
      ['Surface Treatment', 'Architectural multi-rib flute with embossed timber grain'],
    ],
  },
  {
    name: 'Extruded Aluminium/WPC Corner Trims',
    short: '2 edge profiles',
    sw: 'board',
    text: 'Precision L-shaped trim profiles capping the lateral terminations to protect cut ends from moisture ingress and create clean shadow lines.',
    specs: [
      ['Section Profile', 'L-profile with 13 mm return reveal face'],
      ['Protective Seal', 'Shields open extrusion chambers from weather and pests'],
      ['Mounting', 'Concealed clips or structural MS polymer bonding'],
    ],
  },
];

const MODES: Record<'deck' | 'wall', AssemblyModeConfig> = {
  deck: {
    key: 'deck',
    label: 'Exterior Deck System',
    badge: '9 Structural Layers · Pedestals to Planks',
    title: 'WPC Exterior Decking Assembly',
    subtitle:
      'Engineered sub-frame, self-leveling pedestals, concealed fastener clips, and 3-chamber hollow composite planks designed for heavy monsoon runoff and zero rot.',
    strip: [
      ['Board Size', '140 × 25 mm'],
      ['Expansion Gap', '6 mm (calibrated)'],
      ['Joist Chamber', '50 × 40 mm hollow'],
      ['Subframe', 'Adjustable Pedestals'],
    ],
    parts: DECK_PARTS,
    overview: {
      name: 'Monolithic Deck Architecture (9 Layers)',
      text: 'Examine how load is transferred from the walking surface through concealed clips, structural joists, and adjustable pedestals down to the gravel drainage bed. Rainwater drains freely through the 6mm joint gaps with zero pooling.',
      specs: [
        ['Load Distribution', 'Planks → T-clips → Joists → Threaded Pedestals → Compacted Base'],
        ['Hydraulic Path', 'Monsoon rain passes through 6mm joints onto butyl-protected joists'],
        ['Concealed Joinery', '100% hidden clips — zero surface screws on walking plane'],
        ['Rot & Termite Resistance', 'Complete immunity to borer, termites, fungus, and swelling'],
      ],
    },
    cutNote: 'Cut plane active through Joist 3. Reveals hollow chambers and internal screw anchorage.',
    cutBadge: (sel) => (sel >= 7 ? 'Cross-section cut at joist 3' : 'Cross-section at joist 3 · Fascia isolated'),
  },
  wall: {
    key: 'wall',
    label: 'Wall Cladding System',
    badge: '9 Architectural Layers · Masonry to Flutes',
    title: 'WPC Fluted Wall Cladding Assembly',
    subtitle:
      'Ventilated rainscreen facade system with breathable moisture membrane, hollow vertical battens, hidden barbed clips, and interlocking tongue-and-groove fluted panels.',
    strip: [
      ['Panel Size', '144 × 24 mm'],
      ['Air Cavity', '25 mm ventilated'],
      ['Sub-batten', '40 × 25 mm hollow'],
      ['Joint Type', 'Tongue & Groove'],
    ],
    parts: WALL_PARTS,
    overview: {
      name: 'Ventilated Cladding Architecture (9 Layers)',
      text: 'Notice the 25mm air cavity formed by the vertical battens over the breathable membrane. This ensures moisture behind the cladding evaporates quickly, preventing thermal bridging and dampness on interior walls.',
      specs: [
        ['Facade Anchor Path', 'Panels → Concealed Barbed Clips → Battens → Plugs → Masonry'],
        ['Ventilation Gap', 'Continuous 25 mm vertical air circulation prevents mold and damp'],
        ['Acoustic & Thermal', 'Twin internal hollow chambers provide insulation and sound buffering'],
        ['Interlocking Design', 'Tongue & groove interlock protects joints from wind-driven rain'],
      ],
    },
    cutNote: 'Cross-section slicing through center batten showing tongue-and-groove interlock.',
    cutBadge: () => 'Cross-section cut through center batten',
  },
};

const FINISH_COLORS = [
  { name: 'Teak Gold', hex: '#b07a45', bgClass: 'bg-[#b07a45]' },
  { name: 'Charcoal Grey', hex: '#636569', bgClass: 'bg-[#636569]' },
  { name: 'Dark Walnut', hex: '#483427', bgClass: 'bg-[#483427]' },
];

export const WpcAssemblySection: React.FC<WpcAssemblySectionProps> = ({
  onOpenEnquiryModal,
}) => {
  const [activeMode, setActiveMode] = useState<'deck' | 'wall'>('deck');
  const [selectedLayerIndex, setSelectedLayerIndex] = useState<number>(-1);
  const [isAutoExploding, setIsAutoExploding] = useState<boolean>(true);
  const [isAutoSpinning, setIsAutoSpinning] = useState<boolean>(true);
  const [isCutSection, setIsCutSection] = useState<boolean>(false);
  const [explodeSliderVal, setExplodeSliderVal] = useState<number>(70);
  const [activeColorIdx, setActiveColorIdx] = useState<number>(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneControllerRef = useRef<any>(null);

  const currentModeConfig = MODES[activeMode];
  const activePart =
    selectedLayerIndex >= 0 ? currentModeConfig.parts[selectedLayerIndex] : null;

  // Initialize Three.js WebGL engine inside React (no iframe, no nested scrollbar)
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let isDisposed = false;
    let animId = 0;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.localClippingEnabled = true;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 1, 6000);

    // Warm ambient and directional lighting matching showroom palette
    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const d1 = new THREE.DirectionalLight(0xfff5ea, 0.9);
    d1.position.set(300, 600, 400);
    scene.add(d1);

    const d2 = new THREE.DirectionalLight(0xe5edfa, 0.35);
    d2.position.set(-400, 150, -300);
    scene.add(d2);

    function createNoiseTex(baseColor: string, grainCount: number, dotSize: number, lineCount: number) {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = baseColor;
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < grainCount; i++) {
        const v = 140 + ((Math.random() * 115) | 0);
        ctx.fillStyle = `rgba(${v},${v},${v},0.5)`;
        ctx.fillRect(
          Math.random() * 256,
          Math.random() * 256,
          1 + Math.random() * dotSize,
          1 + Math.random() * dotSize
        );
      }
      for (let i = 0; i < lineCount; i++) {
        ctx.fillStyle = 'rgba(70,60,50,0.16)';
        ctx.fillRect(0, Math.random() * 256, 256, 1);
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      return t;
    }

    function createBrickTex() {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#b9b3a6';
      ctx.fillRect(0, 0, 256, 256);
      for (let r = 0; r < 4; r++) {
        const off = r % 2 ? 64 : 0;
        for (let b = -1; b < 3; b++) {
          const x = b * 128 + off;
          const y = r * 64;
          const rr = 150 + ((Math.random() * 30) | 0);
          const gg = 78 + ((Math.random() * 20) | 0);
          const bb = 60 + ((Math.random() * 18) | 0);
          ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
          ctx.fillRect(x + 2, y + 2, 124, 60);
        }
      }
      for (let i = 0; i < 1800; i++) {
        ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.12})`;
        ctx.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 2, 1 + Math.random() * 2);
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(1, 2);
      return t;
    }

    const woodTex = createNoiseTex('#e6e3dc', 2600, 2.5, 40);
    woodTex.repeat.set(0.02, 0.02);
    const woodBox = woodTex.clone();
    woodBox.needsUpdate = true;
    woodBox.repeat.set(10, 1);
    const gravTex = createNoiseTex('#cfcac2', 3500, 5, 0);
    gravTex.repeat.set(7, 5);

    const DS = THREE.DoubleSide;
    const makeMat = (opts: THREE.MeshStandardMaterialParameters) => {
      opts.side = DS;
      if (opts.roughness === undefined) opts.roughness = 0.7;
      return new THREE.MeshStandardMaterial(opts);
    };

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    function createAssembly(layerMats: THREE.MeshStandardMaterial[][], cfg: any) {
      const pivot = new THREE.Group();
      rootGroup.add(pivot);
      const L = layerMats.map(() => {
        const g = new THREE.Group();
        pivot.add(g);
        return g;
      });
      layerMats.forEach((mats, k) =>
        mats.forEach((m) => {
          m.userData.k = k;
        })
      );
      const asmObj: any = Object.assign(
        {
          pivot,
          L,
          layerMats,
          allMats: layerMats.reduce((acc, curr) => acc.concat(curr), []),
        },
        cfg
      );

      asmObj.add = (k: number, geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number) => {
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, z);
        L[k].add(mesh);
        return mesh;
      };
      asmObj.plane = new THREE.Plane(cfg.planeNormal.clone(), cfg.planeConst);
      asmObj.localPlane = new THREE.Plane(cfg.planeNormal.clone(), cfg.planeConst);
      return asmObj;
    }

    // Build Deck Assembly
    function buildDeck() {
      const mGround = makeMat({ color: 0x77716a, map: gravTex, roughness: 1 });
      const mPed = makeMat({ color: 0x3d3f42, roughness: 0.6, metalness: 0.3 });
      const mPedS = makeMat({ color: 0xc6c9cd, roughness: 0.35, metalness: 0.8 });
      const mJoist = makeMat({ color: 0xb9bcc0, roughness: 0.4, metalness: 0.6 });
      const mTape = makeMat({ color: 0x2b2d30, roughness: 0.9 });
      const mClip = makeMat({ color: 0x4b4f55, roughness: 0.55 });
      const mClipS = makeMat({ color: 0xd0d2d6, roughness: 0.3, metalness: 0.85 });
      const mBoard = makeMat({ color: 0xb07a45, map: woodTex, roughness: 0.85 });
      const mFas = makeMat({ color: 0xb07a45, map: woodBox, roughness: 0.85 });
      const mFasG = makeMat({ color: 0x2a2018, roughness: 1 });
      const mFasS = makeMat({ color: 0xd0d2d6, roughness: 0.3, metalness: 0.85 });

      const a = createAssembly(
        [[mGround], [mPed, mPedS], [mJoist], [mTape], [mClip], [mClipS], [mBoard], [mFas, mFasG], [mFasS]],
        {
          axis: 'y',
          OFF: [0, 0.45, 0.9, 1.3, 1.7, 2.1, 2.6, 3.2, 3.7],
          ANCH: [
            [300, -100, 190],
            [220, -58, 165],
            [307, -36.5, 165],
            [300, -15, 55],
            [-146, -5, 165],
            [146, -12, 171.5],
            [219, 12.5, 190],
            [300, -10, 198],
            [-250, -10, 198.75],
          ],
          planeNormal: new THREE.Vector3(0, 0, -1),
          planeConst: 55,
          cutBeyond: [7, 8],
          boardMats: [mBoard, mFas],
          views: { default: { ry: -0.7, tilt: 0.42 }, cut: { ry: -0.3, tilt: 0.3 } },
        }
      );

      const add = a.add;
      const NB = 4;
      const PITCH = 146;
      const BLEN = 380;
      const JZ = [-165, -55, 55, 165];
      const JLEN = 614;

      add(0, new THREE.BoxGeometry(700, 12, 460), mGround, 0, -100.5, 0);

      const gDisc = new THREE.CylinderGeometry(30, 30, 4, 28);
      const gStem = new THREE.CylinderGeometry(8, 8, 30, 16);
      const gHead = new THREE.CylinderGeometry(24, 24, 4, 28);
      const gNut = new THREE.CylinderGeometry(13, 13, 6, 6);

      JZ.forEach((z) =>
        [-220, 0, 220].forEach((x) => {
          add(1, gDisc, mPed, x, -92.5, z);
          add(1, gHead, mPed, x, -58.5, z);
          add(1, gStem, mPedS, x, -75.5, z);
          add(1, gNut, mPedS, x, -84, z);
        })
      );

      const js = new THREE.Shape();
      js.moveTo(-25, -20);
      js.lineTo(25, -20);
      js.lineTo(25, 20);
      js.lineTo(-25, 20);
      js.closePath();
      const jh = new THREE.Path();
      jh.moveTo(-20, -15);
      jh.lineTo(20, -15);
      jh.lineTo(20, 15);
      jh.lineTo(-20, 15);
      jh.closePath();
      js.holes.push(jh);
      const jg = new THREE.ExtrudeGeometry(js, { depth: JLEN, bevelEnabled: false });
      jg.translate(0, 0, -JLEN / 2);
      jg.rotateY(Math.PI / 2);
      JZ.forEach((z) => add(2, jg, mJoist, 0, -36.5, z));

      const tg = new THREE.BoxGeometry(JLEN - 4, 2, 30);
      JZ.forEach((z) => add(3, tg, mTape, 0, -15.5, z));

      const gPlate = new THREE.BoxGeometry(22, 2, 16);
      const gStemC = new THREE.BoxGeometry(4, 9.5, 6);
      const gFlange = new THREE.BoxGeometry(14, 4, 6);
      const gSH = new THREE.CylinderGeometry(2.3, 2.3, 1.5, 14);
      const gSS = new THREE.CylinderGeometry(1.2, 1.2, 10.5, 10);
      JZ.forEach((z) =>
        [-146, 0, 146].forEach((x) => {
          add(4, gPlate, mClip, x, -13.5, z);
          add(4, gStemC, mClip, x, -7.75, z);
          add(4, gFlange, mClip, x, -1, z);
          [-6.5, 6.5].forEach((dz) => {
            add(5, gSH, mClipS, x, -11.75, z + dz);
            add(5, gSS, mClipS, x, -17.75, z + dz);
          });
        })
      );

      const s = new THREE.Shape();
      [
        [-70, -12.5],
        [70, -12.5],
        [70, -3],
        [66, -3],
        [66, 1],
        [70, 1],
        [70, 12.5],
        [-70, 12.5],
        [-70, 1],
        [-66, 1],
        [-66, -3],
        [-70, -3],
      ].forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])));
      s.closePath();
      [-59, -16, 27].forEach((x) => {
        const p = new THREE.Path();
        p.moveTo(x, -7.5);
        p.lineTo(x + 32, -7.5);
        p.lineTo(x + 32, 7.5);
        p.lineTo(x, 7.5);
        p.closePath();
        s.holes.push(p);
      });
      const bg = new THREE.ExtrudeGeometry(s, { depth: BLEN, bevelEnabled: false });
      bg.translate(0, 0, -BLEN / 2);
      const rg = new THREE.BoxGeometry(3, 1.6, BLEN);
      for (let i = 0; i < NB; i++) {
        const bx = (i - 1.5) * PITCH;
        add(6, bg, mBoard, bx, 0, 0);
        for (let x = -60; x <= 60; x += 10) add(6, rg, mBoard, bx + x, 13.3, 0);
      }

      const FZ = BLEN / 2 + 4;
      add(7, new THREE.BoxGeometry(600, 45, 8), mFas, 0, -10, FZ);
      [2, -8].forEach((y) => add(7, new THREE.BoxGeometry(596, 1.2, 0.6), mFasG, 0, y, FZ + 4.1));
      const gFH = new THREE.CylinderGeometry(3.5, 3.5, 1.5, 14);
      gFH.rotateX(Math.PI / 2);
      const gFS = new THREE.CylinderGeometry(1.6, 1.6, 22, 10);
      gFS.rotateX(Math.PI / 2);
      [-250, -125, 0, 125, 250].forEach((x) => {
        add(8, gFH, mFasS, x, -10, FZ + 4.75);
        add(8, gFS, mFasS, x, -10, FZ - 7);
      });
      return a;
    }

    // Build Wall Assembly
    function buildWall() {
      const bt = createBrickTex();
      const mWall = makeMat({ color: 0xffffff, map: bt, roughness: 0.95 });
      const mMem = makeMat({ color: 0x5d7f9a, roughness: 0.5 });
      const mPlug = makeMat({ color: 0xd9d2c3, roughness: 0.6 });
      const mBat = makeMat({ color: 0xb9bcc0, roughness: 0.4, metalness: 0.6 });
      const mScrB = makeMat({ color: 0xd0d2d6, roughness: 0.3, metalness: 0.85 });
      const mClipW = makeMat({ color: 0x4b4f55, roughness: 0.55 });
      const mScrC = makeMat({ color: 0xd0d2d6, roughness: 0.3, metalness: 0.85 });
      const mPanel = makeMat({ color: 0xb07a45, map: woodTex, roughness: 0.85 });
      const mTrim = makeMat({ color: 0xb07a45, map: woodTex, roughness: 0.85 });

      const a = createAssembly(
        [[mWall], [mMem], [mPlug], [mBat], [mScrB], [mClipW], [mScrC], [mPanel], [mTrim]],
        {
          axis: 'z',
          OFF: [0, 0.5, 1.0, 1.6, 2.3, 2.9, 3.4, 4.0, 4.6],
          ANCH: [
            [225, 235, -20],
            [225, 235, 1],
            [150, 144, -10],
            [150, 215, 15],
            [150, 144, 30],
            [150, 84, 32],
            [158, 84, 30.5],
            [210, 144, 55],
            [213, 0, 44],
          ],
          planeNormal: new THREE.Vector3(-1, 0, 0),
          planeConst: 0,
          cutBeyond: [],
          boardMats: [mPanel, mTrim],
          views: { default: { ry: -0.85, tilt: 0.3 }, cut: { ry: -1.25, tilt: 0.2 } },
        }
      );

      const add = a.add;
      const BX = [-150, 0, 150];
      const SY = [-144, 0, 144];

      add(0, new THREE.BoxGeometry(460, 500, 40), mWall, 0, 0, -20);
      add(1, new THREE.BoxGeometry(460, 500, 1.5), mMem, 0, 0, 0.8);

      const gPB = new THREE.CylinderGeometry(4, 4, 29, 14);
      gPB.rotateX(Math.PI / 2);
      const gPH = new THREE.CylinderGeometry(6, 6, 1, 16);
      gPH.rotateX(Math.PI / 2);
      BX.forEach((x) =>
        SY.forEach((y) => {
          add(2, gPB, mPlug, x, y, -14.5);
          add(2, gPH, mPlug, x, y, 2);
        })
      );

      const bs = new THREE.Shape();
      bs.moveTo(-20, -12.5);
      bs.lineTo(20, -12.5);
      bs.lineTo(20, 12.5);
      bs.lineTo(-20, 12.5);
      bs.closePath();
      const bh = new THREE.Path();
      bh.moveTo(-16, -8.5);
      bh.lineTo(16, -8.5);
      bh.lineTo(16, 8.5);
      bh.lineTo(-16, 8.5);
      bh.closePath();
      bs.holes.push(bh);
      const bgm = new THREE.ExtrudeGeometry(bs, { depth: 440, bevelEnabled: false });
      bgm.translate(0, 0, -220);
      bgm.rotateX(Math.PI / 2);
      BX.forEach((x) => add(3, bgm, mBat, x, 0, 15.5));

      const gBH = new THREE.CylinderGeometry(4.5, 4.5, 2, 16);
      gBH.rotateX(Math.PI / 2);
      const gBS = new THREE.CylinderGeometry(2, 2, 40, 10);
      gBS.rotateX(Math.PI / 2);
      BX.forEach((x) =>
        SY.forEach((y) => {
          add(4, gBH, mScrB, x, y, 29);
          add(4, gBS, mScrB, x, y, 8);
        })
      );

      const gCP = new THREE.BoxGeometry(24, 16, 2);
      const gCR = new THREE.BoxGeometry(8, 4, 5);
      const gCH = new THREE.CylinderGeometry(2.5, 2.5, 1, 14);
      gCH.rotateX(Math.PI / 2);
      const gCS = new THREE.CylinderGeometry(1.2, 1.2, 12, 10);
      gCS.rotateX(Math.PI / 2);
      BX.forEach((x) =>
        SY.forEach((yc) => {
          const y = yc - 60;
          add(5, gCP, mClipW, x, y, 29);
          add(5, gCR, mClipW, x, y, 32.5);
          add(6, gCH, mScrC, x + 8, y, 30.5);
          add(6, gCS, mScrC, x + 8, y, 24);
        })
      );

      const prof = [
        [0, -72],
        [8, -72],
        [8, -66],
        [14, -66],
        [14, -72],
        [24, -72],
        [24, 72],
        [14, 72],
        [14, 78],
        [8, 78],
        [8, 72],
        [0, 72],
        [0, -56],
        [4, -56],
        [4, -64],
        [0, -64],
      ];
      const ps = new THREE.Shape();
      prof.forEach((p, i) => (i ? ps.lineTo(-p[0], p[1]) : ps.moveTo(-p[0], p[1])));
      ps.closePath();
      [
        [-60, -4],
        [4, 60],
      ].forEach((h) => {
        const p = new THREE.Path();
        p.moveTo(-6, h[0]);
        p.lineTo(-20, h[0]);
        p.lineTo(-20, h[1]);
        p.lineTo(-6, h[1]);
        p.closePath();
        ps.holes.push(p);
      });
      const pg = new THREE.ExtrudeGeometry(ps, { depth: 420, bevelEnabled: false });
      pg.translate(0, 0, -210);
      pg.rotateY(Math.PI / 2);
      const rib = new THREE.BoxGeometry(396, 6, 1.6);
      SY.forEach((yc) => {
        add(7, pg, mPanel, 0, yc, 31);
        [-48, -24, 0, 24, 48].forEach((h) => add(7, rib, mPanel, 0, yc + h, 55.8));
      });

      const ts = new THREE.Shape();
      [
        [210, 31],
        [213, 31],
        [213, 58],
        [200, 58],
        [200, 55],
        [210, 55],
      ].forEach((p, i) => (i ? ts.lineTo(p[0], p[1]) : ts.moveTo(p[0], p[1])));
      ts.closePath();
      const tgm = new THREE.ExtrudeGeometry(ts, { depth: 432, bevelEnabled: false });
      tgm.translate(0, 0, -216);
      tgm.rotateX(Math.PI / 2);
      add(8, tgm, mTrim, 0, 0, 0);
      const tl = add(8, tgm, mTrim, 0, 0, 0);
      tl.scale.x = -1;
      return a;
    }

    const assemblies = { deck: buildDeck(), wall: buildWall() };
    let currentAsm = assemblies.deck;
    assemblies.wall.pivot.visible = false;

    rootGroup.updateMatrixWorld(true);
    Object.keys(assemblies).forEach((n) => {
      const a = (assemblies as any)[n];
      a.boxes = a.L.map((g: THREE.Group) => new THREE.Box3().setFromObject(g));
      a.ctr = a.boxes.map((b: THREE.Box3) => b.getCenter(new THREE.Vector3()));
      a.rad = a.boxes.map((b: THREE.Box3) => b.getSize(new THREE.Vector3()).length() / 2);
    });

    const stateRef = {
      sel: selectedLayerIndex,
      auto: isAutoExploding,
      spin: isAutoSpinning,
      cut: isCutSection,
      Et: explodeSliderVal,
      phase: 1.98,
      mode: activeMode,
    };

    function applySelection(a: any, selIdx: number) {
      a.allMats.forEach((m: THREE.MeshStandardMaterial) => {
        const dim = selIdx >= 0 && m.userData.k !== selIdx;
        m.transparent = dim;
        m.opacity = dim ? 0.08 : 1;
        m.depthWrite = !dim;
        m.emissive.setHex(selIdx >= 0 && m.userData.k === selIdx ? 0x221a10 : 0x000000);
        m.needsUpdate = true;
      });
    }

    function applyClip(isCut: boolean, selIdx: number) {
      Object.keys(assemblies).forEach((n) => {
        const a = (assemblies as any)[n];
        const s = a === currentAsm ? selIdx : -1;
        a.allMats.forEach((m: THREE.MeshStandardMaterial) => {
          const k = m.userData.k;
          const clip = isCut && !(a.cutBeyond.indexOf(k) >= 0 && a.cutBeyond.indexOf(s) >= 0);
          m.clippingPlanes = clip ? [a.plane] : [];
          m.needsUpdate = true;
        });
      });
    }

    function fit(hw: number, hh: number) {
      const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      return Math.max(hh / t, hw / (t * camera.aspect)) * 1.1;
    }

    let rx = 0.42;
    let tilt = 0.42;
    let ry = -0.7;
    let goalV: { ry: number; tilt: number } | null = null;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let Ecur = stateRef.Et;
    let lastTime = performance.now();
    let W = 1;
    let H = 1;

    function handleResize() {
      if (!container || !canvas) return;
      W = container.clientWidth || 1;
      H = container.clientHeight || 1;
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
    }

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      goalV = null;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      ry += (e.clientX - lastX) * 0.009;
      tilt = Math.max(-1.3, Math.min(1.3, tilt + (e.clientY - lastY) * 0.009));
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    const mn = new THREE.Vector3();
    const mx = new THREE.Vector3();
    let camD = 1000;

    function animate(now: number) {
      if (isDisposed) return;
      animId = requestAnimationFrame(animate);

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (stateRef.auto) {
        stateRef.phase += dt * 0.6;
        const sv = 0.5 - 0.5 * Math.cos(stateRef.phase);
        stateRef.Et = sv * 100;
        setExplodeSliderVal(Math.round(stateRef.Et));
      }

      Ecur += (stateRef.Et - Ecur) * (1 - Math.exp(-dt * 7));
      const E = Ecur;
      const a = currentAsm;
      const ax = a.axis;
      a.L.forEach((g: THREE.Group, k: number) => {
        if (ax === 'y') {
          g.position.y = a.OFF[k] * E;
        } else {
          g.position.z = a.OFF[k] * E;
        }
      });

      let cx: number, cy: number, cz: number, dT: number;
      if (stateRef.sel >= 0) {
        const k = stateRef.sel;
        const o = a.OFF[k] * E;
        cx = a.ctr[k].x;
        cy = a.ctr[k].y + (ax === 'y' ? o : 0);
        cz = a.ctr[k].z + (ax === 'z' ? o : 0);
        dT = Math.max(320, fit(a.rad[k] * 0.9, a.rad[k] * 0.6));
      } else {
        mn.set(1e9, 1e9, 1e9);
        mx.set(-1e9, -1e9, -1e9);
        for (let k = 0; k < 9; k++) {
          const b = a.boxes[k];
          const o = a.OFF[k] * E;
          const oy = ax === 'y' ? o : 0;
          const oz = ax === 'z' ? o : 0;
          mn.x = Math.min(mn.x, b.min.x);
          mx.x = Math.max(mx.x, b.max.x);
          mn.y = Math.min(mn.y, b.min.y + oy);
          mx.y = Math.max(mx.y, b.max.y + oy);
          mn.z = Math.min(mn.z, b.min.z + oz);
          mx.z = Math.max(mx.z, b.max.z + oz);
        }
        cx = (mn.x + mx.x) / 2;
        cy = (mn.y + mx.y) / 2;
        cz = (mn.z + mx.z) / 2;
        dT = fit(0.5 * Math.hypot(mx.x - mn.x, mx.z - mn.z) * 0.95, (mx.y - mn.y) / 2 + 60);
      }

      const kf = 1 - Math.exp(-dt * 6);
      a.pivot.position.x += (-cx - a.pivot.position.x) * kf;
      a.pivot.position.y += (-cy - a.pivot.position.y) * kf;
      a.pivot.position.z += (-cz - a.pivot.position.z) * kf;
      camD += (dT - camD) * kf;
      camera.position.set(0, 0, camD);

      if (stateRef.spin && !isDragging && !goalV) {
        ry += dt * 0.28;
      }

      if (goalV) {
        const dy = Math.atan2(Math.sin(goalV.ry - ry), Math.cos(goalV.ry - ry));
        ry += dy * kf;
        tilt += (goalV.tilt - tilt) * kf;
        if (Math.abs(dy) < 0.003 && Math.abs(goalV.tilt - tilt) < 0.003) goalV = null;
      }

      rx += (tilt - rx) * (1 - Math.exp(-dt * 12));
      rootGroup.rotation.set(rx, ry, 0);
      rootGroup.updateMatrixWorld(true);
      a.plane.copy(a.localPlane).applyMatrix4(a.pivot.matrixWorld);

      renderer.render(scene, camera);
    }

    applySelection(assemblies.deck, -1);
    applySelection(assemblies.wall, -1);
    applyClip(false, -1);
    animId = requestAnimationFrame(animate);

    sceneControllerRef.current = {
      setMode: (modeKey: 'deck' | 'wall') => {
        stateRef.mode = modeKey;
        currentAsm = (assemblies as any)[modeKey];
        Object.keys(assemblies).forEach((n) => {
          (assemblies as any)[n].pivot.visible = n === modeKey;
          applySelection((assemblies as any)[n], -1);
        });
        currentAsm.pivot.position.set(0, 0, 0);
        applyClip(stateRef.cut, stateRef.sel);
        const g = currentAsm.views[stateRef.cut ? 'cut' : 'default'];
        goalV = { ry: g.ry, tilt: g.tilt };
      },
      selectLayer: (idx: number) => {
        stateRef.sel = idx;
        applySelection(currentAsm, idx);
        applyClip(stateRef.cut, idx);
      },
      setColor: (hexStr: string) => {
        const c = new THREE.Color(hexStr);
        Object.keys(assemblies).forEach((n) =>
          (assemblies as any)[n].boardMats.forEach((m: THREE.MeshStandardMaterial) => m.color.copy(c))
        );
      },
      setCut: (cutVal: boolean) => {
        stateRef.cut = cutVal;
        if (cutVal) {
          stateRef.spin = false;
          setIsAutoSpinning(false);
          const g = currentAsm.views.cut;
          goalV = { ry: g.ry, tilt: g.tilt };
        }
        applyClip(cutVal, stateRef.sel);
      },
      setAutoExplode: (val: boolean) => {
        stateRef.auto = val;
      },
      setAutoSpin: (val: boolean) => {
        stateRef.spin = val;
      },
      setExplodeSlider: (val: number) => {
        stateRef.auto = false;
        stateRef.Et = val;
      },
      resetCamera: () => {
        const g = currentAsm.views[stateRef.cut ? 'cut' : 'default'];
        goalV = { ry: g.ry, tilt: g.tilt };
      },
    };

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      renderer.dispose();
    };
  }, []);

  // Sync mode changes to 3D scene
  const handleModeSwitch = (mode: 'deck' | 'wall') => {
    setActiveMode(mode);
    setSelectedLayerIndex(-1);
    if (sceneControllerRef.current) {
      sceneControllerRef.current.setMode(mode);
    }
  };

  // Sync layer selection
  const handleSelectLayer = (idx: number) => {
    setSelectedLayerIndex(idx);
    if (sceneControllerRef.current) {
      sceneControllerRef.current.selectLayer(idx);
    }
  };

  // Sync color changes
  const handleColorChange = (idx: number) => {
    setActiveColorIdx(idx);
    if (sceneControllerRef.current) {
      sceneControllerRef.current.setColor(FINISH_COLORS[idx].hex);
    }
  };

  // Sync cut section toggle
  const handleToggleCut = () => {
    const nextCut = !isCutSection;
    setIsCutSection(nextCut);
    if (sceneControllerRef.current) {
      sceneControllerRef.current.setCut(nextCut);
    }
  };

  // Sync auto explode toggle
  const handleToggleAutoExplode = () => {
    const next = !isAutoExploding;
    setIsAutoExploding(next);
    if (sceneControllerRef.current) {
      sceneControllerRef.current.setAutoExplode(next);
    }
  };

  // Sync auto spin toggle
  const handleToggleAutoSpin = () => {
    const next = !isAutoSpinning;
    setIsAutoSpinning(next);
    if (sceneControllerRef.current) {
      sceneControllerRef.current.setAutoSpin(next);
    }
  };

  // Sync slider change
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setExplodeSliderVal(val);
    setIsAutoExploding(false);
    if (sceneControllerRef.current) {
      sceneControllerRef.current.setExplodeSlider(val);
    }
  };

  // Camera reset
  const handleResetCamera = () => {
    if (sceneControllerRef.current) {
      sceneControllerRef.current.resetCamera();
    }
  };

  const handleStepLayer = (delta: number) => {
    const nextIdx =
      selectedLayerIndex < 0 ? (delta > 0 ? 0 : 8) : (selectedLayerIndex + delta + 9) % 9;
    handleSelectLayer(nextIdx);
  };

  return (
    <section
      id="assembly-view"
      className="relative py-14 lg:py-20 bg-gradient-to-b from-orange-50/40 via-white to-slate-50 border-t border-b border-orange-100 overflow-hidden"
    >
      {/* Decorative ambient background */}
      <div className="absolute top-0 left-1/3 w-[36rem] h-96 bg-orange-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[36rem] h-96 bg-rose-200/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-[1720px] w-full mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8">
        {/* Header Strip: Title, Subtitle, Mode Switcher, and Metric Highlights */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-4 border-b border-slate-200/80">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-200 text-xs font-bold tracking-wider uppercase shadow-2xs">
                <Box className="w-3.5 h-3.5 text-orange-600" />
                <span>Interactive 3D Architectural Studio</span>
              </span>

              {/* Mode Switcher Buttons */}
              <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 shadow-inner">
                <button
                  type="button"
                  onClick={() => handleModeSwitch('deck')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    activeMode === 'deck'
                      ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  WPC Deck Assembly
                </button>
                <button
                  type="button"
                  onClick={() => handleModeSwitch('wall')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    activeMode === 'wall'
                      ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  WPC Wall Cladding
                </button>
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
              Under the Surface:{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-700 to-red-600">
                {currentModeConfig.title}
              </span>
            </h2>

            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {currentModeConfig.subtitle}
            </p>
          </div>

          {/* Quick Specifications Strip */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-5 bg-white/90 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200 shadow-xs">
            {currentModeConfig.strip.map(([k, v], idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
                  {k}
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-slate-800 font-mono mt-0.5">
                  {v}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Studio Grid: 3D Canvas Stage (Left/Center) & Layer Spec Inspector (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: 3D Stage & Interactive Physical Controls (Sticky on Desktop) */}
          <div className="lg:col-span-7 xl:col-span-7 lg:sticky lg:top-20 z-10 flex flex-col gap-3">
            {/* 3D WebGL Canvas Container - Compact viewing window */}
            <div
              ref={containerRef}
              className="relative w-full h-[260px] sm:h-[300px] md:h-[330px] lg:h-[350px] xl:h-[370px] rounded-2xl overflow-hidden border border-slate-200/90 shadow-md bg-radial from-slate-100 via-slate-200/70 to-slate-300/80"
            >
              <canvas
                ref={canvasRef}
                className="w-full h-full block cursor-grab active:cursor-grabbing focus:outline-none"
                tabIndex={0}
                aria-label="3D architectural model of WPC assembly"
              />

              {/* Status Badges on Stage */}
              {isCutSection && (
                <div className="absolute left-3 top-3 bg-orange-600/95 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-xs border border-orange-400">
                  {currentModeConfig.cutBadge(selectedLayerIndex)}
                </div>
              )}

              {/* Floating Camera Reset Button */}
              <button
                type="button"
                onClick={handleResetCamera}
                className="absolute right-3 top-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/85 hover:bg-white backdrop-blur-md border border-slate-300 text-[11px] font-semibold text-slate-800 shadow-xs transition-all hover:border-orange-500"
                title="Reset Camera Angle"
              >
                <RotateCcw className="w-3 h-3 text-slate-600" />
                <span>Reset View</span>
              </button>

              {/* Interactive Orbit Hint */}
              <div className="absolute left-3 bottom-3 pointer-events-none bg-slate-900/65 backdrop-blur-md text-white/90 text-[10px] font-medium px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-1.5">
                <Compass className="w-3 h-3 text-orange-400" />
                <span>Drag to orbit 360° · Tap pills to isolate layers</span>
              </div>
            </div>

            {/* Stage Controls Toolbar - Compact & Visible with 3D Model */}
            <div className="bg-white rounded-2xl p-3 sm:p-3.5 border border-slate-200/90 shadow-xs flex flex-col gap-2.5">
              {/* Row 1: Action Toggles & Surface Color Finishes */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleToggleAutoExplode}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                      isAutoExploding
                        ? 'bg-orange-50 border-orange-300 text-orange-950 shadow-2xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <Sparkles
                      className={`w-3.5 h-3.5 ${isAutoExploding ? 'text-orange-600' : 'text-slate-400'}`}
                    />
                    <span>Animate</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleCut}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                      isCutSection
                        ? 'bg-orange-50 border-orange-300 text-orange-950 shadow-2xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <Scissors
                      className={`w-3.5 h-3.5 ${isCutSection ? 'text-orange-600' : 'text-slate-400'}`}
                    />
                    <span>Cut Section</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleAutoSpin}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                      isAutoSpinning
                        ? 'bg-orange-50 border-orange-300 text-orange-950 shadow-2xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <RotateCcw
                      className={`w-3.5 h-3.5 ${isAutoSpinning ? 'text-orange-600' : 'text-slate-400'}`}
                    />
                    <span>Spin</span>
                  </button>
                </div>

                {/* Surface Colour Swatches */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Finish:
                  </span>
                  <div className="flex items-center gap-1">
                    {FINISH_COLORS.map((c, i) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => handleColorChange(i)}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[11px] font-semibold transition-all ${
                          activeColorIdx === i
                            ? 'border-orange-500 bg-orange-50 text-slate-900 ring-1 ring-orange-300'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                        title={`${c.name} finish`}
                      >
                        <span className={`w-2.5 h-2.5 rounded-full ${c.bgClass} shadow-2xs border border-black/10`} />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 2: Explode Expansion Slider */}
              <div className="flex items-center gap-3 pt-0.5">
                <label
                  htmlFor="sec-explode-slider"
                  className="text-[11px] font-bold uppercase tracking-wider text-slate-500 w-24 shrink-0"
                >
                  Explosion Span
                </label>
                <input
                  id="sec-explode-slider"
                  type="range"
                  min="0"
                  max="100"
                  value={explodeSliderVal}
                  onChange={handleSliderChange}
                  className="flex-1 accent-orange-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                />
                <span className="text-xs font-mono font-bold text-slate-700 w-10 text-right">
                  {explodeSliderVal}%
                </span>
              </div>

              {/* Row 3: 9-Layer Quick Pills */}
              <div className="pt-2 border-t border-slate-100 flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Isolate Layer (1–9):
                  </span>
                  {selectedLayerIndex >= 0 && (
                    <button
                      type="button"
                      onClick={() => handleSelectLayer(-1)}
                      className="text-[11px] font-semibold text-orange-600 hover:text-orange-700 underline"
                    >
                      Show All Layers
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-9 gap-1 sm:gap-1.5">
                  {currentModeConfig.parts.map((p, idx) => {
                    const isSelected = selectedLayerIndex === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectLayer(isSelected ? -1 : idx)}
                        className={`h-7 sm:h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center transition-all ${
                          isSelected
                            ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-2xs ring-1 ring-orange-300'
                            : 'bg-slate-100 hover:bg-orange-50 text-slate-700 hover:text-orange-950 border border-slate-200'
                        }`}
                        title={`Layer ${idx + 1}: ${p.name}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Layer Spec Inspector & Layer Legend */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-5">
            {/* Active Layer Details Card */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-orange-700 bg-orange-50 px-2.5 py-1 rounded-md border border-orange-200">
                  {selectedLayerIndex < 0
                    ? 'Complete Architecture'
                    : `Layer ${selectedLayerIndex + 1} of 9`}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleStepLayer(-1)}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                    title="Previous layer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStepLayer(1)}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                    title="Next layer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
                  {selectedLayerIndex < 0
                    ? currentModeConfig.overview.name
                    : activePart?.name}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {selectedLayerIndex < 0
                    ? currentModeConfig.overview.text
                    : activePart?.text}
                </p>
              </div>

              {/* Specifications Table */}
              <div className="border-t border-slate-100 pt-3 flex flex-col divide-y divide-slate-100 text-xs">
                {(selectedLayerIndex < 0
                  ? currentModeConfig.overview.specs
                  : activePart?.specs || []
                ).map(([specKey, specVal], idx) => (
                  <div key={idx} className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <span className="font-bold text-slate-500 uppercase tracking-wider text-[11px]">
                      {specKey}
                    </span>
                    <span className="sm:col-span-2 font-medium text-slate-800">
                      {specVal}
                    </span>
                  </div>
                ))}
              </div>

              {/* Direct Enquiry CTA */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiryModal(
                      activePart
                        ? `Specification: ${activePart.name} (${currentModeConfig.label})`
                        : `${currentModeConfig.title} Estimation`
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white text-xs font-bold shadow-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {selectedLayerIndex >= 0
                      ? `Enquire About ${activePart?.name}`
                      : 'Inquire About Complete System'}
                  </span>
                </button>
              </div>
            </div>

            {/* Complete 9-Layer Stack Hierarchy Legend */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col gap-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Layer Hierarchy (Bottom to Top)
              </h4>

              <div className="flex flex-col gap-1.5">
                {currentModeConfig.parts.map((p, idx) => {
                  const isSelected = selectedLayerIndex === idx;
                  const dotColor =
                    p.sw === 'board' ? FINISH_COLORS[activeColorIdx].hex : p.sw;

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectLayer(isSelected ? -1 : idx)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all ${
                        isSelected
                          ? 'bg-orange-100/90 border border-orange-300 shadow-xs'
                          : 'hover:bg-slate-50 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono text-xs font-bold text-slate-400 w-4">
                          {idx + 1}
                        </span>
                        <span
                          className="w-3 h-3 rounded-full shrink-0 border border-black/20"
                          style={{ backgroundColor: dotColor }}
                        />
                        <span className="text-xs font-bold text-slate-800 truncate">
                          {p.name}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500 shrink-0 ml-2">
                        {p.short}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
