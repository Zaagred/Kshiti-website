export interface AnatomicalLayer {
  id: string;
  layerNumber: number;
  name: string;
  tagline: string;
  thickness: string;
  composition: string;
  function: string;
  visualGradient: string;
  accentColor: string;
  edgeColor: string;
  patternType: 'woodgrain' | 'stone' | 'composite' | 'acoustic' | 'clip' | 'uv' | 'core';
  metrics: { [key: string]: string };
}

export interface ApplicationScenario {
  id: string;
  title: string;
  subtitle: string;
  bestSuitedFor: string;
  recommendedSubstrate: string;
  adhesiveOrFixing: string;
  installationSpeed: string;
  weatherResistance: string;
  visualNote: string;
}

export interface InstallationStep {
  step: number;
  title: string;
  summary: string;
  instruction: string;
  toolsNeeded: string[];
  proTip: string;
}

export interface ClimateTestResult {
  title: string;
  kshitiMetric: string;
  kshitiStatus: string;
  conventionalMetric: string;
  conventionalStatus: string;
  explanation: string;
  testingStandard: string;
}

export interface MaterialAnatomyItem {
  id: string;
  name: string;
  shortCode: string;
  category: string;
  tagline: string;
  image: string;
  profileDimensions: string;
  totalThickness: string;
  density: string;
  fireRating: string;
  waterAbsorption: string;
  soundDamping: string;
  summaryDescription: string;
  layers: AnatomicalLayer[];
  applications: ApplicationScenario[];
  installationSteps: InstallationStep[];
  climateTests: {
    water: ClimateTestResult;
    termite: ClimateTestResult;
    fire: ClimateTestResult;
    traffic: ClimateTestResult;
  };
}

export const MATERIAL_ANATOMIES: MaterialAnatomyItem[] = [
  {
    id: 'wpc-fluted',
    name: 'Architectural WPC Fluted Louvers',
    shortCode: 'WPC-LOUVER-22',
    category: 'Wall & Ceiling Cladding',
    tagline: 'Deep 3D timber ribs with tongue-and-groove hidden fasteners',
    image: '/assets/images/product_fluted_wall_louvers_1791543325787.jpg',
    profileDimensions: '160mm Effective Width × 2900mm Standard Length',
    totalThickness: '22mm Flute Depth (3.5mm Core Base)',
    density: '0.72 g/cm³ Extruded Matrix',
    fireRating: 'Class B1 (Flame Retardant, Self-Extinguishing)',
    waterAbsorption: '0.04% (24-Hour Submersion)',
    soundDamping: 'NRC 0.35 (Acoustic Cavity Diffusion)',
    summaryDescription:
      'Engineered for premium feature walls, TV backdrops, and acoustic baffles. Designed with precision interlocking ribs and hollow expansion cells that insulate sound and prevent warping in heavy monsoon climates.',
    layers: [
      {
        id: 'wpc-l-1',
        layerNumber: 1,
        name: 'UV-Cured Anti-Scratch Protective Shield',
        tagline: 'Scratch & Color-Fastness Shield',
        thickness: '0.15 mm',
        composition: 'Cross-linked Polyurethane UV resin with nano-alumina ceramic particles',
        function:
          'Protects the timber aesthetics against direct sunlight UV degradation, yellowing, fingernail scratches, and household chemical stains.',
        visualGradient: 'from-amber-100/90 via-orange-100/70 to-yellow-50/80',
        accentColor: '#f59e0b',
        edgeColor: '#d97706',
        patternType: 'uv',
        metrics: {
          'Scratch Resistance': '4H Pencil Hardness',
          'UV Rating': '500+ Hours QUV Non-Yellowing',
          'Stain Repellency': 'Zero Absorption (Oil/Ink/Tea)',
        },
      },
      {
        id: 'wpc-l-2',
        layerNumber: 2,
        name: 'High-Definition Architectural Woodgrain Foil',
        tagline: '3D Tactile Timber Embellishment',
        thickness: '0.22 mm',
        composition: 'Rotogravure printed polymer foil with thermo-fused micro-embossed grain',
        function:
          'Replicates natural Burma Teak, Walnut, and Smoked Charcoal grain with tactile tactile micro-grooves that mimic kiln-dried timber without felled forest logs.',
        visualGradient: 'from-amber-700 via-yellow-800 to-amber-900',
        accentColor: '#b45309',
        edgeColor: '#92400e',
        patternType: 'woodgrain',
        metrics: {
          'Print Resolution': '1200 DPI Micro-Infiltration',
          'Grain Depth': '0.08 mm Tactile Relief',
          'Adhesion Strength': 'Thermal Vacuum Fusion > 3.5 MPa',
        },
      },
      {
        id: 'wpc-l-3',
        layerNumber: 3,
        name: 'Solid Extruded 60/30/10 WPC Fluted Core',
        tagline: 'Monolithic Composite Body',
        thickness: '18.5 mm Rib Height',
        composition: '60% Reclaimed Teakwood Fibers + 30% Virgin HDPE + 10% Coupling/Anti-Fungal Agents',
        function:
          'Forms the primary architectural 3D fluted profile. Provides immense structural rigidity, screw-retention, and absolute immunity to wood-boring insects.',
        visualGradient: 'from-amber-900 via-stone-800 to-amber-950',
        accentColor: '#78350f',
        edgeColor: '#451a03',
        patternType: 'core',
        metrics: {
          'Flexural Strength': '38.5 MPa',
          'Density': '0.72 g/cm³',
          'Termite Resistance': '100% Synthetic Immunity (ASTM D3345)',
        },
      },
      {
        id: 'wpc-l-4',
        layerNumber: 4,
        name: 'Interlocking Acoustic Cavity Chambers',
        tagline: 'Sound Diffusion & Weight Reduction',
        thickness: '14.0 mm Hollow Voids',
        composition: 'Dual-wall extruded cellular air chambers with engineered internal stiffener ribs',
        function:
          'Traps ambient echo and sound waves between wall partitions while allowing passive micro-ventilation to prevent behind-wall moisture accumulation.',
        visualGradient: 'from-stone-900 via-stone-800 to-slate-900',
        accentColor: '#57534e',
        edgeColor: '#292524',
        patternType: 'acoustic',
        metrics: {
          'Acoustic Attenuation': 'ΔRw = 14 dB (Sound Transmission)',
          'Thermal Resistance': 'R-Value 0.28 m²K/W',
          'Weight Efficiency': '35% Lighter than solid lumber',
        },
      },
      {
        id: 'wpc-l-5',
        layerNumber: 5,
        name: 'Concealed 304 Stainless Steel Interlocking Fastener Rail',
        tagline: 'Invisible Mechanical Anchoring',
        thickness: '1.2 mm SS304 Gauge',
        composition: 'Marine-grade SS304 stainless steel stamped clip with countersunk fastener channel',
        function:
          'Locks into the louver tongue groove, anchoring panels to the wall frame without visible screwheads, nails, or cosmetic surface punctures.',
        visualGradient: 'from-slate-300 via-zinc-400 to-slate-500',
        accentColor: '#64748b',
        edgeColor: '#475569',
        patternType: 'clip',
        metrics: {
          'Pull-Out Force': '> 650 N per clip anchor',
          'Corrosion Grade': 'Grade 304 Marine Proof',
          'Fixing Method': 'Interlocking tongue & groove slide',
        },
      },
    ],
    applications: [
      {
        id: 'app-wpc-1',
        title: 'Luxury Living Room Acoustic TV Backdrop',
        subtitle: 'Accent wall feature with ambient LED cove integration',
        bestSuitedFor: 'High-end residential villas, penthouses, and apartment lounges',
        recommendedSubstrate: '12mm Marine Plywood or bare plastered brickwork (with primer)',
        adhesiveOrFixing: 'Hybrid MS Polymer adhesive beads + SS304 concealed starter clips',
        installationSpeed: '12 ft × 10 ft wall completed in ~4 hours by 1 installer',
        weatherResistance: 'Zero swelling even in 95% relative humidity during monsoon months',
        visualNote: 'Pairs seamlessly with warm 3000K LED strip lighting hidden in corner channels',
      },
      {
        id: 'app-wpc-2',
        title: 'Commercial Reception & Conference Baffles',
        subtitle: 'Sound-dampening architectural wall & ceiling panels',
        bestSuitedFor: 'Resort lobbies, corporate boardrooms, boutique hotels & restaurants',
        recommendedSubstrate: 'Lightweight GI metal stud frames (50mm stud spacing)',
        adhesiveOrFixing: 'Self-tapping zinc-coated screws through concealed louver flanges',
        installationSpeed: '25 m² covered per 8-hour shift',
        weatherResistance: 'Self-extinguishing Class B1 flame retardant compliant',
        visualNote: 'Eliminates room echo and creates linear visual depth in long corridors',
      },
      {
        id: 'app-wpc-3',
        title: 'Pillar Wrapping & Curved Column Cladding',
        subtitle: 'Seamless vertical cladding around structural RCC columns',
        bestSuitedFor: 'Open-plan living areas, showroom entrances, and banquet halls',
        recommendedSubstrate: 'Curved wooden framework or cylindrical RCC column with adhesive grid',
        adhesiveOrFixing: 'High-tack construction polyurethane adhesive + micro-pin brad nails',
        installationSpeed: '1 pillar completed in ~90 minutes',
        weatherResistance: 'Does not chip or crack when lightly flexed around gentle curves',
        visualNote: 'Conceals raw industrial concrete columns into warm architectural timber pillars',
      },
    ],
    installationSteps: [
      {
        step: 1,
        title: 'Substrate Verification & Laser Leveling',
        summary: 'Ensure backing surface is plumb, dry, and free from peeling paint',
        instruction:
          'Use a green laser cross-line level to project vertical reference lines. Check for surface undulations greater than 2mm. If fixing directly to masonry, apply a masonry moisture sealer.',
        toolsNeeded: ['Green Beam Laser Level', 'Spirit Level', 'Measuring Tape'],
        proTip: 'Always leave a 3mm expansion perimeter along ceilings and baseboards.',
      },
      {
        step: 2,
        title: 'Concealed Starter Track & First Louver Anchor',
        summary: 'Anchor the perimeter profile and slide the initial louver into position',
        instruction:
          'Fasten the bottom starter L-trim or stainless steel base clip using countersunk drywall screws. Apply continuous vertical zig-zag beads of MS Polymer adhesive on the back face of the first panel.',
        toolsNeeded: ['Sausage Gun / Cartridge Dispenser', 'Cordless Drill Driver', 'SS Screws'],
        proTip: 'Wipe excess adhesive immediately with an isopropyl alcohol wipe before cure.',
      },
      {
        step: 3,
        title: 'Interlocking Tongue-and-Groove Progression',
        summary: 'Engage consecutive louvers with tactile click-fit alignment',
        instruction:
          'Slide the tongue of panel #2 into the receiving groove of panel #1. Press firmly against the wall. Fasten a concealed clip onto the rear tongue every 400mm along the height.',
        toolsNeeded: ['Rubber Mallet', 'Tapping Block', 'Stainless Steel Concealed Clips'],
        proTip: 'Use a soft rubber mallet to tap panels together without denting the fluted profile.',
      },
      {
        step: 4,
        title: 'End-Cap Trim & Integrated Lighting Seal',
        summary: 'Snap on matching WPC edge trims or route LED diffuser channels',
        instruction:
          'Measure and cut the final perimeter edge profile. Insert matching color-coded edge trims. If installing backlighting, place silicone diffuser channels in the corner shadow line.',
        toolsNeeded: ['Fine-Tooth Miter Saw (80T Blade)', 'Utility Knife', 'Caulking Gun'],
        proTip: 'Use an 80-tooth carbide miter saw blade at high RPM for glass-smooth burr-free cuts.',
      },
    ],
    climateTests: {
      water: {
        title: '72-Hour Continuous Water Submersion Test',
        kshitiMetric: '0.04% Thickness Swell',
        kshitiStatus: 'Zero Delamination / Dimensionally Stable',
        conventionalMetric: '22.8% Thickness Swell',
        conventionalStatus: 'Severe Swelling, Warping & Fungal Growth',
        explanation:
          'Standard plywood and MDF absorb water like a sponge and delaminate into separate plies. Kshiti WPC louvers utilize a hydrophobic virgin polymer matrix that water molecules cannot penetrate.',
        testingStandard: 'ASTM D1037 / EN 317 Standard Water Soak',
      },
      termite: {
        title: 'Subterranean Termite & Wood Borer Attack',
        kshitiMetric: 'Rating 10 (Zero Damage)',
        kshitiStatus: '100% Immune (No Cellulose Digestion)',
        conventionalMetric: 'Rating 2 (Extensive Failure)',
        conventionalStatus: 'Internal Cavities Eaten Within 18 Months',
        explanation:
          'Termites and wood borers digest cellulose fiber in natural timber. Because the wood flour in Kshiti WPC is fully encapsulated in polymer resin at 180°C, insects cannot digest or nest inside.',
        testingStandard: 'ASTM D3345 Laboratory Termite Exposure',
      },
      fire: {
        title: 'Direct Flame Spread & Ignition Exposure',
        kshitiMetric: 'Class B1 Flame Retardant',
        kshitiStatus: 'Self-Extinguishes Within 4 Seconds of Flame Removal',
        conventionalMetric: 'Class B3 / Readily Combustible',
        conventionalStatus: 'Rapid Flame Propagation & Toxic Smoke',
        explanation:
          'Contains halogen-free inorganic mineral flame suppressants. When in contact with fire, it forms a protective carbonaceous char that isolates oxygen and halts flame spread.',
        testingStandard: 'DIN 4102-1 Class B1 Flammability Protocol',
      },
      traffic: {
        title: 'Impact & Surface Abrasion Resistance',
        kshitiMetric: 'No Surface Denting @ 2500g Ball Drop',
        kshitiStatus: '4H Scratch-Resistant Hard Coat',
        conventionalMetric: 'Permanent Indentation & Gouges',
        conventionalStatus: 'Veneer Cracks & Peels Easily',
        explanation:
          'The UV-cured nano-alumina protective shield resists furniture knocks, vacuum cleaner bumpers, and daily family wear without touch-up polish.',
        testingStandard: 'ISO 4586-2 Falling Ball Impact Test',
      },
    },
  },
  {
    id: 'spc-flooring',
    name: 'Waterproof SPC Rigid Core Flooring',
    shortCode: 'SPC-CLICK-5MM',
    category: 'Waterproof Luxury Flooring',
    tagline: 'Stone polymer composite planks with patented glueless click-lock system',
    image: '/assets/images/product_spc_flooring_planks_1791543351612.jpg',
    profileDimensions: '180mm Width × 1220mm Length Plank Size',
    totalThickness: '5.0mm (4.0mm Core + 1.0mm Attached IXPE Underlay)',
    density: '2.05 g/cm³ Ultra-Dense Limestone Composite',
    fireRating: 'Class B1-s1 (Self-Extinguishing, Low Smoke)',
    waterAbsorption: '0.00% (Submersion Proof)',
    soundDamping: 'IIC 72 dB / STC 71 dB (Sound Acoustic Isolation)',
    summaryDescription:
      'Engineered specifically to solve the dampness, hollow clatter, and expansion warping of conventional laminate flooring. Consists of 70% natural limestone powder fused with polymer, yielding a stone-solid plank that will never cup or curl.',
    layers: [
      {
        id: 'spc-l-1',
        layerNumber: 1,
        name: 'Diamond Ceramic UV Shield & Wear Layer',
        tagline: 'High-Traffic Commercial Protective Coat',
        thickness: '0.50 mm (20 mil Commercial Grade)',
        composition: 'Double-cure transparent PVC resin infused with microscopic aluminum oxide ceramic spheres',
        function:
          'Guards against dog claws, stiletto heels, dragging dining chairs, coffee spills, and high foot traffic abrasions.',
        visualGradient: 'from-sky-100/90 via-cyan-100/70 to-blue-50/80',
        accentColor: '#0284c7',
        edgeColor: '#0369a1',
        patternType: 'uv',
        metrics: {
          'Abrasion Class': 'AC4 / AC5 Heavy Commercial Rating',
          'Slip Resistance': 'R10 Certified Anti-Skid Texture',
          'Stain Barrier': 'Hydrophobic Oleophobic Nano-Seal',
        },
      },
      {
        id: 'spc-l-2',
        layerNumber: 2,
        name: 'High-Definition Synchronized 3D Woodgrain Film',
        tagline: 'In-Register Embossed Oak & Teak Aesthetic',
        thickness: '0.12 mm',
        composition: '4K Micro-etched virgin vinyl film printed with light-stable UV organic pigments',
        function:
          'Provides hyper-realistic timber visuals where the surface texture matches the visual woodgrain knots and rings identically.',
        visualGradient: 'from-amber-600 via-yellow-700 to-amber-800',
        accentColor: '#d97706',
        edgeColor: '#b45309',
        patternType: 'woodgrain',
        metrics: {
          'Pattern Repeat': '1 in 16 Planks Unique Variation',
          'Color Fastness': 'Grade 6+ Blue Wool Scale',
          'Embossing Depth': 'True In-Register 0.05mm Texture',
        },
      },
      {
        id: 'spc-l-3',
        layerNumber: 3,
        name: '70% Limestone Stone Polymer Composite Rigid Core',
        tagline: 'Dense Solid Stone Composite Matrix',
        thickness: '3.38 mm',
        composition: '70% Micronized Natural Calcium Carbonate (Limestone) + 25% Virgin PVC Resin + 5% Stabilizers',
        function:
          'Eliminates thermal expansion and contraction. Will not telegraph subfloor imperfections or dent under heavy safes or wardrobes.',
        visualGradient: 'from-stone-200 via-slate-300 to-stone-400',
        accentColor: '#64748b',
        edgeColor: '#475569',
        patternType: 'core',
        metrics: {
          'Dimensional Stability': '≤ 0.08% at 80°C (EN 434)',
          'Static Indentation': '≤ 0.05 mm (ASTMF1914)',
          'Density': '2.05 g/cm³ (Stone Solid Core)',
        },
      },
      {
        id: 'spc-l-4',
        layerNumber: 4,
        name: 'Patented Unilin Click-Lock Interlocking Profile',
        tagline: 'Glueless Mechanical Micro-Bevel Joint',
        thickness: 'Milled into Rigid Core Perimeter',
        composition: 'High-precision diamond-tooled locking tongue & groove joint profile',
        function:
          'Allows rapid dry DIY or professional installation without messy toxic glues, nails, or subfloor adhesive curing times.',
        visualGradient: 'from-zinc-400 via-stone-400 to-zinc-500',
        accentColor: '#71717a',
        edgeColor: '#52525b',
        patternType: 'clip',
        metrics: {
          'Locking Tensile Strength': '> 3.8 kN/m Joint Pull Resistance',
          'Joint Clearance': 'Zero Gap Water-Tight Interlock',
          'Disassembly Capability': 'Re-usable & Relocatable Planks',
        },
      },
      {
        id: 'spc-l-5',
        layerNumber: 5,
        name: 'Integrated 1.0mm Acoustic IXPE Foam Underlayment',
        tagline: 'Sound Deadening & Moisture Barrier Backing',
        thickness: '1.0 mm Pre-Attached',
        composition: 'Irradiated Cross-Linked Polyethylene closed-cell high-density acoustic foam',
        function:
          'Absorbs footfall impact noise (eliminating hollow plastic click noises), bridges micro-undulations, and blocks rising subfloor moisture.',
        visualGradient: 'from-slate-800 via-slate-900 to-zinc-950',
        accentColor: '#334155',
        edgeColor: '#1e293b',
        patternType: 'acoustic',
        metrics: {
          'Sound Insulation': 'ΔLw = 21 dB Impact Reduction',
          'Thermal Insulation': 'Keeps floors warm underfoot in winter',
          'Mold & Mildew': 'Zero Fungal Colonization (ASTM G21)',
        },
      },
    ],
    applications: [
      {
        id: 'app-spc-1',
        title: 'Complete Home & Villa Flooring (Living, Bed, Kitchen)',
        subtitle: 'Continuous seamless timber aesthetic throughout all rooms',
        bestSuitedFor: 'Master bedrooms, open-concept living rooms, modern kitchens, home offices',
        recommendedSubstrate: 'Self-levelled concrete screed, existing vitrified tiles, flat marble',
        adhesiveOrFixing: '100% Glueless floating installation with Unilin click lock',
        installationSpeed: '500 sq.ft completed in 1 single day with zero drying downtime',
        weatherResistance: 'Zero expansion or cupping during rainy season humidity swings',
        visualNote: 'Can be mopped with wet soapy water without swelling fears',
      },
      {
        id: 'app-spc-2',
        title: 'Boutique Coffee Shops, Clinics & High-End Retail',
        subtitle: 'Commercial wear resistance with sound absorption',
        bestSuitedFor: 'Retail fashion stores, dental clinics, cafes, co-working lounges',
        recommendedSubstrate: 'Existing commercial ceramic flooring without demolition mess',
        adhesiveOrFixing: 'Floating click-lock over existing tile (no debris or tile chipping)',
        installationSpeed: 'Overnight renovation allows opening the next morning',
        weatherResistance: 'Spill-proof against coffee, sanitizer, milk, and high foot traffic',
        visualNote: 'Provides acoustic hush so busy commercial spaces feel peaceful',
      },
      {
        id: 'app-spc-3',
        title: 'Luxury Coorg Resort Cottages & Basements',
        subtitle: 'Eliminates cold damp floors in hill country climates',
        bestSuitedFor: 'Resort guest chalets, hill villas, lakeside properties, ground floor suites',
        recommendedSubstrate: 'Poured concrete or PCC slab with 100-micron vapor barrier sheet',
        adhesiveOrFixing: 'Click-lock floating installation',
        installationSpeed: 'Fast multi-room execution for hotel turnaround',
        weatherResistance: 'Unaffected by rising subfloor dampness or hillside mist',
        visualNote: 'Pleasant warm feeling under bare feet without requiring underfloor heating',
      },
    ],
    installationSteps: [
      {
        step: 1,
        title: 'Acclimatization & Floor Flatness Inspection',
        summary: 'Acclimatize unopened boxes for 24 hours at room temperature',
        instruction:
          'Inspect the subfloor with a 2-meter straightedge. Maximum allowable tolerance is 2mm over 2 meters. Scrape away mortar debris and vacuum thoroughly.',
        toolsNeeded: ['2m Straightedge', 'Moisture Meter', 'Heavy-Duty Vacuum Cleaner'],
        proTip: 'If laying over existing tiles, ensure all loose tiles are re-bonded first.',
      },
      {
        step: 2,
        title: 'Perimeter Expansion Spacers Placement',
        summary: 'Place 6mm expansion shims along all walls, doorframes, and pipes',
        instruction:
          'Set 6mm plastic spacers along the perimeter. SPC expands minimally, but maintaining perimeter breathing clearance guarantees lifetime stability.',
        toolsNeeded: ['6mm Flooring Spacers', 'Measuring Tape', 'Pencil'],
        proTip: 'Never pin down baseboards tightly against the floor; attach baseboards to the wall.',
      },
      {
        step: 3,
        title: 'Angle-and-Drop Click Locking Technique',
        summary: 'Insert short side first, then angle the long side into the groove',
        instruction:
          'Hold plank #2 at a 25-degree angle, slide the tongue into the receiving groove of plank #1, and fold flat. Tap gently with an SPC tapping block to engage the micro-lock.',
        toolsNeeded: ['SPC Heavy Tapping Block', 'Deadblow Non-Marring Mallet', 'Flooring Pull Bar'],
        proTip: 'Score the wear layer twice with a sharp utility knife, then snap cleanly over your knee.',
      },
      {
        step: 4,
        title: 'Skirting Board & Transition Profile Fitting',
        summary: 'Conceal perimeter expansion gaps with color-matched WPC scotia',
        instruction:
          'Remove perimeter spacers. Fasten color-matched waterproof WPC baseboards to the walls using silicone or brad pins. Install T-moldings at external doorways.',
        toolsNeeded: ['Miter Box & Hand Saw', 'Caulking Gun', 'Brad Nailer'],
        proTip: 'Walk on the new floor immediately after finishing the last plank—zero wait time!',
      },
    ],
    climateTests: {
      water: {
        title: 'Water Submersion & Moisture Penetration',
        kshitiMetric: '0.00% Swelling',
        kshitiStatus: '100% Submersion Proof (Stone-PVC Matrix)',
        conventionalMetric: '18.4% Edge Peaking & Swell',
        conventionalStatus: 'Ruined Planks, Must Be Ripped Out',
        explanation:
          'Laminate flooring uses compressed wood pulp (HDF) which blows up when soaked. Kshiti SPC contains zero wood pulp; limestone and PVC do not absorb water molecules.',
        testingStandard: 'ISO 24336 Submersion Thickness Swell Test',
      },
      termite: {
        title: 'Insect & Microorganism Resistance',
        kshitiMetric: 'Immune (Zero Edible Nutrients)',
        kshitiStatus: 'Inorganic Limestone-Polymer Structure',
        conventionalMetric: 'Susceptible to Wood Borers',
        conventionalStatus: 'Plywood & Parquet Damaged Internally',
        explanation:
          'With 70% stone content and food-free polymer, there are no organic cellulose starches for termites or silverfish to feed upon.',
        testingStandard: 'ASTM G21 Anti-Microbial & Anti-Fungal Protocol',
      },
      fire: {
        title: 'Cigarette Burn & Fire Classification',
        kshitiMetric: 'Class B1-s1 Certified',
        kshitiStatus: 'Stubbed Cigarette Leaves No Permanent Mark',
        conventionalMetric: 'Class B3 / Flammable',
        conventionalStatus: 'Burns Readily and Blisters Rapidly',
        explanation:
          'High limestone content acts as an internal heat sink, preventing ignition from hot coal drops, candles, or electrical shorts.',
        testingStandard: 'EN 13501-1 Reaction to Fire Classification',
      },
      traffic: {
        title: 'Heavy Caster Chair & Heavy Pet Scratch Test',
        kshitiMetric: '25,000 Revs Castor Chair Certified',
        kshitiStatus: 'No Scratches / 0.5mm Ceramic Shield',
        conventionalMetric: 'Surface Matte Wear in 3,000 Revs',
        conventionalStatus: 'Pattern Peels Away from Substrate',
        explanation:
          'Microscopic diamond-ceramic particles disperse point pressure from dog nails, luggage wheels, and rolling office chairs without scratching.',
        testingStandard: 'EN 425 Castor Chair Test Rig',
      },
    },
  },
  {
    id: 'pvc-marble',
    name: 'UV High-Gloss PVC Marble Sheets',
    shortCode: 'PVC-MARBLE-3MM',
    category: 'Decorative Wall Cladding',
    tagline: 'Mirrored Italian Calacatta stone look at 1/10th the weight and zero porosity',
    image: '/assets/images/product_pvc_marble_sheet_1791543338319.jpg',
    profileDimensions: '1220mm × 2440mm (4 ft × 8 ft Standard Sheet)',
    totalThickness: '3.0mm Sheet Gauge',
    density: '1.95 g/cm³ Engineered Stone Polymer Matrix',
    fireRating: 'Class B1 (Fire Resistant)',
    waterAbsorption: '0.00% (Zero Porosity, Acid Resistant)',
    soundDamping: 'Reflective Surface with Impact Damping',
    summaryDescription:
      'The modern alternative to heavy natural Italian marble slabs. Delivers an ultra-flat, 98% optical mirror gloss that never stains with turmeric or wine, eliminates annual marble polishing, and installs directly over existing bathroom tiles.',
    layers: [
      {
        id: 'pvc-m-1',
        layerNumber: 1,
        name: 'Dual-Cure Optical Mirror UV Topcoat',
        tagline: '98% High-Gloss Stain-Proof Glass Finish',
        thickness: '0.12 mm Mirror Coat',
        composition: 'Double-pass Ultraviolet-cured acrylic oligomer resin with fluorocarbon stain repellent',
        function:
          'Creates the deep reflective luster of diamond-polished marble. Repels turmeric curry stains, hair dye, water scale, and soap scum completely.',
        visualGradient: 'from-amber-50/95 via-orange-100/60 to-rose-50/90',
        accentColor: '#f97316',
        edgeColor: '#ea580c',
        patternType: 'uv',
        metrics: {
          'Gloss Rating': '≥ 98 GU (Optical Mirror Reflection)',
          'Chemical Resistance': 'Immune to Turmeric, Coffee & Alcohol',
          'Cleanability': 'Wipes clean with micro-fiber and plain water',
        },
      },
      {
        id: 'pvc-m-2',
        layerNumber: 2,
        name: '4K Micro-Infiltration Italian Marble Film',
        tagline: 'Bookmatched Calacatta Gold & Nero Marquina Veins',
        thickness: '0.18 mm High-Res Film',
        composition: 'High-density photographic film scanned from real Carrara & Calacatta mountain quarry slabs',
        function:
          'Renders continuous organic veining, crystalline depth, and realistic mineral inclusions without repeat artificial patterns.',
        visualGradient: 'from-slate-100 via-stone-200 to-amber-100',
        accentColor: '#e2e8f0',
        edgeColor: '#cbd5e1',
        patternType: 'stone',
        metrics: {
          'Scan Fidelity': '4K Micro-Infiltration Lithography',
          'Vein Alignment': 'Bookmatch-compatible A/B sheets available',
          'UV Stability': 'Colorfast for 15+ years indoors',
        },
      },
      {
        id: 'pvc-m-3',
        layerNumber: 3,
        name: 'Polymer Thermal Stress Buffer Layer',
        tagline: 'Shock & Elasticity Intermediate Bond',
        thickness: '0.30 mm Elastic Membrane',
        composition: 'Modified elastic PVC copolymer with silane coupling agents',
        function:
          'Bridges the rigid base and the surface film, absorbing thermal expansion differences and preventing surface micro-cracking.',
        visualGradient: 'from-zinc-200 via-stone-300 to-zinc-300',
        accentColor: '#a1a1aa',
        edgeColor: '#71717a',
        patternType: 'core',
        metrics: {
          'Elongation at Break': '> 120%',
          'Impact Dampening': 'Eliminates brittle shatter of real stone',
          'Interlayer Peel Strength': '> 4.2 N/mm',
        },
      },
      {
        id: 'pvc-m-4',
        layerNumber: 4,
        name: 'High-Density Calcium Carbonate PVC Substrate',
        tagline: 'Rigid Flame-Retardant Engineered Base',
        thickness: '2.30 mm Solid Substrate',
        composition: '75% Fine Precipitated Calcium Carbonate + 25% Pure PVC Polymer with B1 Fire Additives',
        function:
          'Provides structural stiffness and flexibility: lightweight enough to carry upstairs (16 kg vs 180 kg for real marble), yet rigid and flat.',
        visualGradient: 'from-stone-300 via-zinc-400 to-stone-500',
        accentColor: '#78716c',
        edgeColor: '#57534e',
        patternType: 'composite',
        metrics: {
          'Specific Gravity': '1.95 g/cm³',
          'Flexibility': 'Can bend around 30cm radius columns',
          'Weight per Sheet': '16 kg (vs 160 kg for 20mm granite)',
        },
      },
      {
        id: 'pvc-m-5',
        layerNumber: 5,
        name: 'Micro-Textured High-Tack Adhesion Backing',
        tagline: 'Silicone & MS Polymer Grip Texture',
        thickness: '0.10 mm Etched Relief',
        composition: 'Plasma-treated anti-static polymer with textured waffle ribs for chemical bond mechanical anchor',
        function:
          'Provides maximum mechanical bite for silicone sealants, MS polymer adhesives, or foam mounting tapes against plaster or old tiles.',
        visualGradient: 'from-zinc-600 via-stone-700 to-zinc-800',
        accentColor: '#52525b',
        edgeColor: '#3f3f46',
        patternType: 'clip',
        metrics: {
          'Adhesion Shear Strength': '> 1.8 MPa with MS Polymer',
          'Substrate Compatibility': 'Bonds to Tile, Concrete, Drywall, Ply',
          'Moisture Barrier': 'Complete vapor block behind wall',
        },
      },
    ],
    applications: [
      {
        id: 'app-pvc-1',
        title: 'Bathroom & Shower Wet Wall Transformation',
        subtitle: 'Tile-over-tile seamless marble installation without demolition',
        bestSuitedFor: 'Master shower enclosures, guest restrooms, luxury resort bathrooms',
        recommendedSubstrate: 'Existing ceramic wall tiles, cement plastered masonry, cement board',
        adhesiveOrFixing: 'Neutral cure silicone adhesive + double-sided acrylic foam fixing tape',
        installationSpeed: 'Complete bathroom walls cladded in 1.5 days with zero dust/noise',
        weatherResistance: '100% Waterproof, no grout lines to turn black or grow mold',
        visualNote: 'Eliminates unsightly dirty cement grout lines forever',
      },
      {
        id: 'app-pvc-2',
        title: 'Living Room Media Console & Fluted Panel Surround',
        subtitle: 'Centerpiece marble slab framed with WPC fluted louvers',
        bestSuitedFor: 'Modern apartment TV consoles, villa double-height walls',
        recommendedSubstrate: '12mm Commercial Plywood or drywall framing',
        adhesiveOrFixing: 'Construction adhesive grid + concealed aluminum H-trims & corner L-trims',
        installationSpeed: '8x4 sheet fixed in under 45 minutes',
        weatherResistance: 'Unaffected by AC cold/warm cycling; stays crystal flat',
        visualNote: 'Provides a million-rupee Italian luxury look at a fraction of the cost',
      },
      {
        id: 'app-pvc-3',
        title: 'Kitchen Backsplash & Lift Lobby Wall Paneling',
        subtitle: 'Stain-repellent heat-resistant luxury surface behind counters',
        bestSuitedFor: 'Modular kitchen splash walls, residential elevator lobbies, hotel corridors',
        recommendedSubstrate: 'Plastered brickwork or old kitchen tiles',
        adhesiveOrFixing: 'Silicone beads every 15cm + edge sealant',
        installationSpeed: 'Kitchen counter backdrop done in 2 hours',
        weatherResistance: 'Oil splatter, turmeric, vinegar and steam wipe away instantly',
        visualNote: 'Mirror finish bounces ambient lighting, making small kitchens look twice as large',
      },
    ],
    installationSteps: [
      {
        step: 1,
        title: 'Wall Surface Cleaning & Degreasing',
        summary: 'Wipe walls clean of grease, loose dust, and old soap scum',
        instruction:
          'Ensure the target wall is dry. If fixing over existing ceramic tiles, clean with isopropyl alcohol or detergent to remove soap residue. No tile chipping is necessary.',
        toolsNeeded: ['Degreasing Cleaner', 'Microfiber Cloth', 'Utility Scraper'],
        proTip: 'Use a diamond scuff pad to lightly scratch glazed tiles for 30% higher adhesive bite.',
      },
      {
        step: 2,
        title: 'Precision Sizing & Cutouts for Switches',
        summary: 'Cut with a handheld circular saw or score with an acrylic cutter',
        instruction:
          'Measure the wall dimensions. Mark cuts on the protective film. For straight cuts, clamp a straightedge and cut with a 100-tooth carbide circular saw blade. Drill switch cutouts with hole saws.',
        toolsNeeded: ['Circular Saw or Jigsaw', 'Carbide Hole Saw Set', 'Measuring Tape'],
        proTip: 'Leave the protective transport film ON until all cutting and handling is complete.',
      },
      {
        step: 3,
        title: 'Adhesive Grid Application on Textured Backing',
        summary: 'Apply double-sided high-tack tape strips plus structural silicone beads',
        instruction:
          'Apply 3 vertical strips of structural foam tape (for instant hold). Between the tape strips, apply continuous snake-pattern beads of neutral-cure silicone or MS polymer adhesive.',
        toolsNeeded: ['Caulking Gun', 'Neutral Cure Structural Silicone', 'VHB Foam Tape'],
        proTip: 'Never use cheap acidic silicone; only use neutral-cure silicone to prevent sheet tarnishing.',
      },
      {
        step: 4,
        title: 'Sheet Placement & Aluminum Accent Trim Joint',
        summary: 'Press firmly against wall and insert anodized metal H-joint trims',
        instruction:
          'Lift the sheet into position, starting from the bottom corner. Press firmly using a rubber roller to spread the adhesive. If connecting two sheets, slide a gold or rose-gold aluminum H-trim.',
        toolsNeeded: ['Laminate Hand Pressure Roller', 'Anodized Aluminum Trims', 'Level'],
        proTip: 'Peel off the protective film from top to bottom once the room is cleaned to reveal mirror gloss.',
      },
    ],
    climateTests: {
      water: {
        title: 'Total Water & Steam Resistance',
        kshitiMetric: '0.00% Water Ingress',
        kshitiStatus: 'Zero Porosity (Cannot Absorb Water)',
        conventionalMetric: 'Porosity 0.2% - 1.5% in Real Marble',
        conventionalStatus: 'Stains with Water Rings, Requires Annual Sealing',
        explanation:
          'Natural marble is a porous metamorphic limestone that absorbs dirty bathwater and turns yellow over time. Kshiti PVC marble has zero porosity and is impervious to steam.',
        testingStandard: 'ASTM C97 Absorption and Bulk Specific Gravity',
      },
      termite: {
        title: 'Biological Attack & Mold Colonization',
        kshitiMetric: 'Zero Mold or Insect Risk',
        kshitiStatus: 'Smooth UV Surface Prohibits Mold Spores',
        conventionalMetric: 'Black Mold in Tile Grout Lines',
        conventionalStatus: 'Porous Grout Traps Moisture & Fungus',
        explanation:
          'Without grout lines, soap scum and moisture cannot accumulate in corners, guaranteeing hygienic walling in humid bathrooms.',
        testingStandard: 'ASTM D3273 Fungal Resistance on Interior Surfaces',
      },
      fire: {
        title: 'Flame Retardancy & Self-Extinguishing Performance',
        kshitiMetric: 'Class B1 Flame Retardant',
        kshitiStatus: 'Stops Burning Once Flame Source is Removed',
        conventionalMetric: 'Combustible Plastic Panels (Class B3)',
        conventionalStatus: 'Drips Flaming Droplets',
        explanation:
          '75% inorganic calcium carbonate content starves flames of combustible fuel, qualifying it for public lift lobbies and commercial interiors.',
        testingStandard: 'GB 8624-2012 Combustion Performance of Building Materials',
      },
      traffic: {
        title: 'Spill Stain & Chemical Corrosion Resistance',
        kshitiMetric: 'Zero Staining with Turmeric/Acid/Bleach',
        kshitiStatus: 'Fluorocarbon UV Topcoat Shield',
        conventionalMetric: 'Real Marble Etched by Lemon/Vinegar',
        conventionalStatus: 'Permanent Dull Patches & Stains',
        explanation:
          'Natural marble etches and dissolves instantly when exposed to citrus, vinegar, or acidic bathroom cleaners. Kshiti PVC marble is chemically inert to household acids.',
        testingStandard: 'ASTM D1308 Domestic Chemical Reagent Exposure',
      },
    },
  },
  {
    id: 'wpc-doors',
    name: 'Solid Extruded WPC Doors & Chaukats',
    shortCode: 'WPC-DOOR-35MM',
    category: 'Waterproof Door & Frame Systems',
    tagline: 'Solid extruded monolithic timber replacement engineered for heavy rainfall',
    image: '/assets/images/gallery_coorg_resort_interior_1791543365035.jpg',
    profileDimensions: '30mm & 35mm Thickness · Custom Widths up to 1050mm × 2400mm',
    totalThickness: '35mm Solid Monolithic Extruded Core',
    density: '0.75 g/cm³ Solid Extruded Density',
    fireRating: 'Class B1 (Self-Extinguishing)',
    waterAbsorption: '0.02% (24-Hour Soak)',
    soundDamping: 'Rw 32 dB Acoustic Isolation',
    summaryDescription:
      'The definitive solution for Kodagu, coastal, and rainforest buildings where wooden doors swell and jam every rainy season. Made of 100% extruded solid wood-plastic composite that can be planed, routed, sawed, and screwed exactly like natural timber, but will never warp or rot.',
    layers: [
      {
        id: 'wpc-d-1',
        layerNumber: 1,
        name: 'Triple-Coated Weatherproof PU UV Lacquer',
        tagline: 'Exterior Grade Protective Finish',
        thickness: '0.20 mm Finish',
        composition: 'Polyurethane UV-cured top lacquer with hydrophobic water-beading additives',
        function:
          'Provides resistance to rainfall splash, intense seasonal sunlight, and daily hand-touch oils on door handles.',
        visualGradient: 'from-amber-100 via-orange-100 to-amber-200',
        accentColor: '#d97706',
        edgeColor: '#b45309',
        patternType: 'uv',
        metrics: {
          'Water Beading': 'Contact Angle > 105° Hydrophobic',
          'Paint Adhesion': 'Cross-Hatch Test Class 0 (Zero Flaking)',
          'Finish Choices': 'Matte, Semi-Gloss, or High-Gloss PU',
        },
      },
      {
        id: 'wpc-d-2',
        layerNumber: 2,
        name: 'CNC Precision Architectural Facia Skin',
        tagline: 'Deep 3D Routed Design Grooves',
        thickness: '3.5 mm Surface Solid Crust',
        composition: 'High-density compacted virgin WPC surface shell suitable for V-groove CNC routing',
        function:
          'Allows intricate traditional Kodagu or modern contemporary geometric door carvings directly into the door face without peeling.',
        visualGradient: 'from-amber-800 via-amber-900 to-stone-900',
        accentColor: '#92400e',
        edgeColor: '#78350f',
        patternType: 'woodgrain',
        metrics: {
          'Routing Depth': 'Up to 3.5mm without exposing core voids',
          'Surface Hardness': 'Shore D 78 (High Impact Shell)',
          'Cracking Risk': 'Zero Grain Splitting',
        },
      },
      {
        id: 'wpc-d-3',
        layerNumber: 3,
        name: 'Monolithic Solid Extruded WPC Core',
        tagline: '100% Solid Extruded Wood-Polymer Core',
        thickness: '28.0 mm Solid Extrusion',
        composition: '65% Hardwood Flour + 28% Virgin Polymer + 7% Tougheners (Zero Internal Voids)',
        function:
          'Provides the hefty hand-feel and slamming sound of teakwood, with exceptional screw-retention for heavy European hinges and mortise locks.',
        visualGradient: 'from-stone-800 via-amber-950 to-stone-900',
        accentColor: '#451a03',
        edgeColor: '#292524',
        patternType: 'core',
        metrics: {
          'Screw Retention': '> 1950 N (Edge & Face Retention)',
          'Flexural Modulus': '2600 MPa (Zero Sagging on Hinges)',
          'Internal Voids': '0% (Solid Extruded Homogeneous Core)',
        },
      },
      {
        id: 'wpc-d-4',
        layerNumber: 4,
        name: 'Concealed Heavy-Hardware Reinforcement Zone',
        tagline: 'Mortise Lock & Hinge Anchor Perimeter',
        thickness: 'Integrated Solid Side Stiles',
        composition: 'Solid high-torque screw anchoring zone running continuously down both vertical edges',
        function:
          'Holds heavy 4-inch ball-bearing stainless steel hinges, tower bolts, and multi-point smart digital door locks securely for decades.',
        visualGradient: 'from-zinc-700 via-slate-700 to-zinc-800',
        accentColor: '#475569',
        edgeColor: '#334155',
        patternType: 'clip',
        metrics: {
          'Hinge Load Capacity': 'Up to 90 kg per door assembly',
          'Lock Compatibility': 'Standard European Mortise & Smart Locks',
          'Screw Stripping Resistance': 'Twice as strong as MDF/Flush doors',
        },
      },
      {
        id: 'wpc-d-5',
        layerNumber: 5,
        name: 'Extruded Heavy Chaukat Frame with EPDM Acoustic Gasket',
        tagline: 'Engineered Door Frame with Soft-Close Gasket',
        thickness: '60mm × 125mm Frame Section',
        composition: 'High-density rigid WPC chaukat extrusion with integrated co-extruded EPDM rubber gasket channel',
        function:
          'Replaces traditional teak or honne wood door frames. Eliminates door slamming noise, stops light leaks, and seals out monsoon drafts.',
        visualGradient: 'from-stone-900 via-stone-800 to-slate-900',
        accentColor: '#1c1917',
        edgeColor: '#0c0a09',
        patternType: 'acoustic',
        metrics: {
          'Wall Anchoring': 'Stainless steel anchor fasteners directly to RCC/brick',
          'Acoustic Damping': 'EPDM gasket softens closing impact by 70%',
          'Weather Seal': 'Blocks driving monsoon rain and insects',
        },
      },
    ],
    applications: [
      {
        id: 'app-wpc-d-1',
        title: 'Bathroom & Restroom Wet Area Doors',
        subtitle: 'Can be washed directly with a hand spray or water hose',
        bestSuitedFor: 'Attached master bathrooms, shower rooms, hotel guest bathrooms',
        recommendedSubstrate: 'Matching WPC Chaukat frame anchored to bathroom masonry',
        adhesiveOrFixing: '3 × 4-inch SS304 ball-bearing hinges + cylindrical or mortise lock',
        installationSpeed: 'Fast hanging using standard woodworking carpentry tools',
        weatherResistance: '100% waterproof; bottom edge will never rot or disintegrate',
        visualNote: 'Eliminates the peeling laminate and rotting door bottoms common in hotels',
      },
      {
        id: 'app-wpc-d-2',
        title: 'Balcony & Exposed Terrace Entrance Doors',
        subtitle: 'Withstands driving rainfall and tropical humidity',
        bestSuitedFor: 'Balcony doors, terrace walkouts, utility utility rooms, kitchen back exits',
        recommendedSubstrate: 'RCC lintel and brick jamb with waterproof sealant',
        adhesiveOrFixing: 'Stainless steel anchor bolts and silicone weather sealing',
        installationSpeed: 'Hang and align in 2 hours',
        weatherResistance: 'Will never jam against the frame during July-August heavy rains',
        visualNote: 'Provides high thermal and acoustic insulation against outside monsoon storms',
      },
      {
        id: 'app-wpc-d-3',
        title: 'Resort Cottages & Plantation Homestays in Coorg',
        subtitle: 'Zero maintenance timber aesthetics in misty high-rainfall zones',
        bestSuitedFor: 'Eco-resorts, homestays, estate bungalows, heritage renovations',
        recommendedSubstrate: 'Masonry openings with WPC chaukats or existing stone jambs',
        adhesiveOrFixing: 'Concealed SS fasteners + antique brass or black hardware',
        installationSpeed: 'Standard carpentry workflow',
        weatherResistance: 'Immune to green moss, wood borer beetles, and seasonal shrinkage',
        visualNote: 'Gives the timeless charm of dark teak with modern synthetic durability',
      },
    ],
    installationSteps: [
      {
        step: 1,
        title: 'Chaukat Frame Assembly & Masonry Anchor',
        summary: 'Assemble the 3-piece WPC chaukat and fasten into masonry opening',
        instruction:
          'Screw the head and jambs together at the 45-degree miter joints. Position inside the wall opening with temporary wooden wedges. Fasten using 100mm countersunk frame anchor bolts into RCC jambs.',
        toolsNeeded: ['Rotary Hammer Drill', 'Frame Anchor Bolts (10x100mm)', 'Spirit Level'],
        proTip: 'Inject low-expansion PU foam into the perimeter cavity for superior acoustic insulation.',
      },
      {
        step: 2,
        title: 'Door Shutter Sizing & Edge Planing (If Needed)',
        summary: 'Plane or saw with standard carbide woodworking tools',
        instruction:
          'WPC can be trimmed by up to 10mm on all sides using a circular saw or hand planer. Unlike hollow flush doors, WPC is solid composite all the way through, so trimming will not expose empty paper honeycomb.',
        toolsNeeded: ['Hand Planer or Circular Saw', 'Sanding Block (120 Grit)', 'Measuring Tape'],
        proTip: 'Smooth trimmed edges with 180-grit sandpaper; no edge-banding tape is required.',
      },
      {
        step: 3,
        title: 'Mortise Lock & Hinge Recess Routing',
        summary: 'Route hinge mortises and lock body pocket using a router',
        instruction:
          'Mark hinge positions 200mm from the top and bottom. Route shallow 3mm hinge mortises into the door edge. Drill the mortise lock body pocket and spindle hole.',
        toolsNeeded: ['Plunge Router', 'Chisel', 'Cordless Screwdriver', 'SS304 Hinges'],
        proTip: 'Always pre-drill screw holes with a 3mm pilot drill bit to ensure maximum grip strength.',
      },
      {
        step: 4,
        title: 'Hanging Shutter & EPDM Gasket Insertion',
        summary: 'Mount shutter on hinges and press EPDM rubber gasket into frame channel',
        instruction:
          'Fasten the hinges with stainless steel screws. Check that the door swings smoothly without binding. Press the continuous EPDM rubber gasket into the pre-milled chaukat channel.',
        toolsNeeded: ['Screwdriver', 'Rubber Roller', 'Latch Lubricant'],
        proTip: 'Enjoy the solid, quiet, luxury thud sound when the door closes against the rubber seal.',
      },
    ],
    climateTests: {
      water: {
        title: 'Monsoon Humidity & Direct Water Splash',
        kshitiMetric: '0.00% Dimensional Change',
        kshitiStatus: 'Never Swells, Never Binds or Jams in Frame',
        conventionalMetric: 'Up to 6mm Swelling in Width',
        conventionalStatus: 'Door Jams Tight, Cannot Close in Monsoons',
        explanation:
          'Wooden doors absorb atmospheric humidity, swell in their frames, and require carpenters to shave the edges every monsoon. Kshiti WPC retains identical dimensions year-round.',
        testingStandard: 'IS 2202 Moisture Movement Protocol',
      },
      termite: {
        title: 'Wood Borer & White Ant Immersion',
        kshitiMetric: '100% Synthetic Immunity',
        kshitiStatus: 'Zero Hollow Pockets or Timber Dust',
        conventionalMetric: 'Wood Borers Powder Door Bottoms',
        conventionalStatus: 'Internal Failure Within 3-5 Years',
        explanation:
          'WPC contains no edible starches or untreated organic sapwood, guaranteeing permanent immunity against borers in humid forest belts.',
        testingStandard: 'ASTM D3345 Termite Resistance Test',
      },
      fire: {
        title: 'Fire Door Rating & Smoke Index',
        kshitiMetric: 'Class B1 Self-Extinguishing',
        kshitiStatus: 'Will Not Sustain Combustion Once Flame is Cleared',
        conventionalMetric: 'Class B3 / Fast Burning',
        conventionalStatus: 'Fuels House Fires and Accelerates Flames',
        explanation:
          'Formulated with non-toxic mineral fire retardants that starve flames of oxygen, offering critical escape time during building emergencies.',
        testingStandard: 'DIN 4102 Flammability Standards',
      },
      traffic: {
        title: '100,000 Cycle Slam & Hardware Pull Test',
        kshitiMetric: '> 1950 N Screw Pullout Force',
        kshitiStatus: 'Hinges Remain Tight After 100,000 Slams',
        conventionalMetric: 'Screws Strip & Fall Out of MDF',
        conventionalStatus: 'Hinges Sag and Door Drags on Floor',
        explanation:
          'High density composite provides screw holding strength twice as high as particle board and 30% higher than commercial plywood.',
        testingStandard: 'EN 1191 Resistance to Repeated Opening and Closing',
      },
    },
  },
  {
    id: 'wpc-boards',
    name: 'High-Density Marine WPC Board (0.65 g/cm³)',
    shortCode: 'WPC-BOARD-18MM',
    category: 'Modular Kitchen & Carcass Boards',
    tagline: 'Direct marine plywood replacement for modular kitchens, vanity units & CNC jali',
    image: '/assets/images/hero_interior_wpc_lounge_1791543311340.jpg',
    profileDimensions: '1220mm × 2440mm (8x4 Sheet) · 6mm to 28mm Thickness Options',
    totalThickness: '18mm Standard Kitchen Carcass Gauge',
    density: '0.65 g/cm³ High-Density Virgin Extrusion',
    fireRating: 'Class B1 (Flame Retardant)',
    waterAbsorption: '0.01% (Boiling Water Proof Equivalent)',
    soundDamping: 'Solid Homogeneous Sound Shield',
    summaryDescription:
      'The modern cabinetmaker’s dream. Replaces BWP marine plywood in sink cabinets, vanities, and base modules where plumbing leaks cause expensive plywood to rot and smell. 100% lead-free, non-toxic, and can be CNC routed into intricate jali partitions.',
    layers: [
      {
        id: 'wpc-b-1',
        layerNumber: 1,
        name: 'Ultra-Smooth High-Pressure Calendered Crust',
        tagline: 'Paintable & Laminate-Ready Hard Facia',
        thickness: '1.2 mm Dense Crust Skin',
        composition: 'High-temperature roller-calendered virgin polymer crust with zero porosity',
        function:
          'Provides a mirror-flat foundation for direct PU painting, PVC edge-banding, or bonding decorative laminates without sanding or putty work.',
        visualGradient: 'from-amber-50 via-stone-100 to-amber-100',
        accentColor: '#f59e0b',
        edgeColor: '#d97706',
        patternType: 'uv',
        metrics: {
          'Surface Flatness': 'Zero Telegraphing or Grain Ripples',
          'Paint Compatibility': 'Direct PU, Duco & Enamel paintable',
          'Laminate Bonding': 'Bonds with standard Fevicol / Contact Adhesive',
        },
      },
      {
        id: 'wpc-b-2',
        layerNumber: 2,
        name: 'High Screw-Holding Density Transition Zone',
        tagline: 'Compacted Polymer Reinforcement Band',
        thickness: '2.8 mm Compacted Zone',
        composition: 'Progressively compacted wood flour and polymer matrix engineered to bite screw threads',
        function:
          'Prevents screw stripping during cabinet hinge assembly. Allows repetitive opening and closing of heavy soft-close drawers without loose screws.',
        visualGradient: 'from-amber-200 via-amber-300 to-amber-400',
        accentColor: '#b45309',
        edgeColor: '#92400e',
        patternType: 'core',
        metrics: {
          'Screw Holding (Face)': '> 1850 N',
          'Screw Holding (Edge)': '> 1250 N',
          'Hinges Support': 'Direct mount European clip-on concealed hinges',
        },
      },
      {
        id: 'wpc-b-3',
        layerNumber: 3,
        name: 'Solid Homogeneous Micro-Cellular Core',
        tagline: 'Lightened High-Strength Inner Matrix',
        thickness: '10.0 mm Core Matrix',
        composition: 'Micro-cellular virgin polymer matrix with ultra-fine hardwood flour (Zero air voids)',
        function:
          'Maintains structural rigidity while keeping the sheet weight manageable for cabinetmakers. Can be CNC routed with crisp 90-degree edges without chipping.',
        visualGradient: 'from-stone-200 via-amber-200 to-stone-300',
        accentColor: '#78350f',
        edgeColor: '#451a03',
        patternType: 'composite',
        metrics: {
          'Flexural Modulus': '2400 MPa',
          'Density': '0.65 g/cm³ Certified Grade',
          'Lead & Heavy Metals': '100% Lead-Free (RoHS Compliant)',
        },
      },
      {
        id: 'wpc-b-4',
        layerNumber: 4,
        name: 'Lower Symmetrical Screw Anchor Band',
        tagline: 'Balanced Stress Neutralizer',
        thickness: '2.8 mm Compacted Zone',
        composition: 'Identical chemical density profile to upper zone to ensure perfect sheet balance',
        function:
          'Guarantees zero board cupping or warping over time when laminated on one or both sides.',
        visualGradient: 'from-amber-200 via-amber-300 to-amber-400',
        accentColor: '#b45309',
        edgeColor: '#92400e',
        patternType: 'core',
        metrics: {
          'Symmetry Index': '100% Balanced Stress Distribution',
          'Curvature Tolerance': '0 mm deflection across 8-foot span',
          'Warp Resistance': 'Immune to single-side moisture exposure',
        },
      },
      {
        id: 'wpc-b-5',
        layerNumber: 5,
        name: 'Lower High-Gloss Calendered Base Crust',
        tagline: 'Sealed Impervious Bottom Skin',
        thickness: '1.2 mm Dense Crust Skin',
        composition: 'Mirror-calendered virgin crust matching top layer',
        function:
          'Protects the underside of kitchen cabinets from standing water, cleaning mops, and floor moisture in wet areas.',
        visualGradient: 'from-amber-50 via-stone-100 to-amber-100',
        accentColor: '#f59e0b',
        edgeColor: '#d97706',
        patternType: 'uv',
        metrics: {
          'Moisture Barrier': '0.00% Water Penetration from Underside',
          'Fungal Resistance': 'Zero Bacterial Colonization',
          'Lifespan': '25+ Years in Wet Cabinetry',
        },
      },
    ],
    applications: [
      {
        id: 'app-wpc-b-1',
        title: 'Modular Kitchen Sink & Dishwasher Carcasses',
        subtitle: 'The only material that survives catastrophic under-sink plumbing leaks',
        bestSuitedFor: 'Kitchen sink base cabinets, vanity carcasses, laundry units',
        recommendedSubstrate: 'Self-supporting modular cabinet construction with SS legs',
        adhesiveOrFixing: 'Standard particleboard/drywall screws + PVA/PU edge-banding glue',
        installationSpeed: 'Standard modular cabinet assembly using panel saws and screw guns',
        weatherResistance: 'Standing water under the sink causes zero swelling or odor',
        visualNote: 'Eliminates the rotting, black-moldy sink cabinets found in older kitchens',
      },
      {
        id: 'app-wpc-b-2',
        title: 'Bathroom Vanity Cabinets & Under-Counter Storage',
        subtitle: 'Can be placed right next to open showers without warping',
        bestSuitedFor: 'Floating master bathroom vanities, resort washroom counters',
        recommendedSubstrate: 'Heavy-duty wall anchor brackets into brick/RCC wall',
        adhesiveOrFixing: 'Concealed vanity brackets + PU adhesive bonding',
        installationSpeed: 'Fabricate and install in 1 day',
        weatherResistance: 'Handles daily hot shower steam without bubbling or peeling',
        visualNote: 'Provides clean white hygienic interiors that wipe clean with a wet cloth',
      },
      {
        id: 'app-wpc-b-3',
        title: 'CNC Architectural Jali Partitions & Mandir Backdrops',
        subtitle: 'Crisp intricate laser-like fretwork without edge fraying',
        bestSuitedFor: 'Room dividers, pooja room screens, false ceiling jali patterns',
        recommendedSubstrate: 'Frameless or wooden frame perimeter channel',
        adhesiveOrFixing: 'CNC router with 3mm to 6mm endmill spiral bit',
        installationSpeed: 'Rapid CNC cutting with clean burr-free edges',
        weatherResistance: 'Will not crack or fray in high humidity or direct AC breeze',
        visualNote: 'Smooth edges require only a light coat of paint; no edge filling needed',
      },
    ],
    installationSteps: [
      {
        step: 1,
        title: 'Panel Sizing on Sliding Table Saw',
        summary: 'Cut cleanly with high-tooth carbide woodworking blades',
        instruction:
          'Cut using a 96-tooth triple-chip grind (TCG) carbide blade at 4000-5000 RPM. Feed the sheet smoothly for glass-clean edges without chipping.',
        toolsNeeded: ['Sliding Table Saw or Plunge Track Saw', '96T TCG Blade', 'Ear Protection'],
        proTip: 'Use a scoring blade for double-sided laminated WPC boards for zero chipout on the underside.',
      },
      {
        step: 2,
        title: 'Screw Fastening & Pilot Hole Technique',
        summary: 'Pre-drill pilot holes 1mm smaller than screw core diameter',
        instruction:
          'For 18mm board edge screwing, drill a 2.5mm pilot hole for 3.5mm or 4.0mm wood screws. Use parallel thread screws rather than tapered wood screws for 40% higher grip.',
        toolsNeeded: ['Cordless Drill Driver', 'Parallel Thread Screws', '2.5mm Pilot Bit'],
        proTip: 'Torque setting: set cordless drill clutch to medium to prevent over-tightening.',
      },
      {
        step: 3,
        title: 'Edge-Banding with Hot-Melt Adhesive',
        summary: 'Apply 0.8mm or 2.0mm PVC edge-band tape for seamless protection',
        instruction:
          'Apply PVC edge tape using standard hot-melt edge-bander (set temperature to 170°C). Hand edge-banding can be performed using heat gun and solvent-free contact adhesive.',
        toolsNeeded: ['Edge-Banding Machine or Heat Gun', 'Edge Trimmer / Scraper', 'Felt Pad'],
        proTip: 'Edge-band all sides—even hidden ones—to create an ultra-premium luxury cabinet look.',
      },
      {
        step: 4,
        title: 'Surface Finishing & PU Paint Application',
        summary: 'Apply polyurethane primer and topcoat for automotive-smooth color',
        instruction:
          'Wipe surface with thinner to remove dust. Apply 1 coat of polyurethane base primer. Lightly scuff with 320-grit sandpaper, then spray 2 coats of PU satin or high-gloss finish.',
        toolsNeeded: ['HVLP Paint Spray Gun', '320-Grit Sanding Paper', 'PU Paint System'],
        proTip: 'WPC requires 50% less paint than MDF or raw wood because it does not soak up liquid primer.',
      },
    ],
    climateTests: {
      water: {
        title: 'Boiling Water & Standing Water Soak',
        kshitiMetric: '0.01% Swelling (Immune)',
        kshitiStatus: 'Does Not Delaminate, De-bond, or Smell',
        conventionalMetric: 'Commercial Plywood Delaminates in Boiling Water',
        conventionalStatus: 'Plies Separate & Glue Dissolves',
        explanation:
          'Unlike plywood that depends on formaldehyde urea resins that degrade with water, Kshiti WPC is a monolithic polymer blend that water cannot dissolve.',
        testingStandard: 'IS 303 / IS 710 Boiling Water Resistance Protocol',
      },
      termite: {
        title: 'Subterranean Termite Infestation',
        kshitiMetric: '100% Termite & Borer Proof',
        kshitiStatus: 'Lifetime Replacement Warranty Against Termites',
        conventionalMetric: 'Kitchen Cabinets Destroyed Within 4 Years',
        conventionalStatus: 'Plywood Interior Turned to Fine Dust',
        explanation:
          'Termites are drawn to dark, damp areas behind kitchen sinks. With Kshiti WPC, termites find zero edible matter and bypass your cabinets.',
        testingStandard: 'ASTM D3345 Wood Preservation Standard',
      },
      fire: {
        title: 'Kitchen Stove Proximity & Flammability',
        kshitiMetric: 'Class B1 Flame Retardant',
        kshitiStatus: 'Self-Extinguishing, Halogen-Free',
        conventionalMetric: 'Raw Plywood Accelerates Kitchen Fire',
        conventionalStatus: 'Highly Combustible Timber Fuel',
        explanation:
          'Safe for use adjacent to built-in gas hobs, induction cooktops, and microwave niches.',
        testingStandard: 'UL 94 Vertical Burning Flammability Test',
      },
      traffic: {
        title: 'Heavy Soft-Close Drawer Load & Hinge Cycle',
        kshitiMetric: '> 1850 N Face Retention / 50 kg Drawer Test',
        kshitiStatus: 'Zero Hinge Sag After 80,000 Pull Cycles',
        conventionalMetric: 'Particle Board Screws Strip Out',
        conventionalStatus: 'Drawers Sag and Scrape Against Frame',
        explanation:
          'High density composite core anchors European Blum / Hettich soft-close drawer runners with zero loosening under heavy cast iron cookware loads.',
        testingStandard: 'ANSI/BIFMA X5.5 Desk and Cabinet Products',
      },
    },
  },
];
