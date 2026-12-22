/**
 * Product Catalogue Data Structure for Kshiti Interiors and Traders
 * All 14 initial product categories with detailed specifications,
 * application areas, properties, and enquiry helpers.
 */

export interface ProductCategory {
  id: string;
  name: string;
  shortDesc: string;
  tagline: string;
  productCount: number;
  highlightImage?: string;
  materialFamily: 'WPC' | 'PVC' | 'Flooring' | 'Acoustic & Decorative' | 'Architectural Hardware';
  icon: string;
}

export interface ProductItem {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  description: string;
  images: string[];
  dimensions: string;
  thickness: string;
  specifications: { [key: string]: string };
  finishes: string[];
  applications: string[];
  features: string[];
  densityOrGrade?: string;
  isFeatured?: boolean;
  priceNote: string; // e.g. "Contact for Price"
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'wpc-boards-sheets',
    name: 'WPC Boards & Sheets',
    shortDesc: 'Solid virgin polymer and wood fiber boards for durable furniture, modular kitchens & CNC routing.',
    tagline: '100% Termite Proof & Waterproof Plywood Replacement',
    productCount: 4,
    materialFamily: 'WPC',
    icon: 'Layers',
  },
  {
    id: 'wpc-doors-frames',
    name: 'WPC Doors & Door Frames',
    shortDesc: 'Solid extruded water-resistant doors & heavy-duty chaukat frames suitable for coastal and hill climate.',
    tagline: 'Never Warps, Never Swells in High Humidity',
    productCount: 4,
    materialFamily: 'WPC',
    icon: 'DoorClosed',
  },
  {
    id: 'wpc-window-frames',
    name: 'WPC Window Frames',
    shortDesc: 'Weather-tight window frames with zero rot or insect infestation, ideal for high rainfall regions.',
    tagline: 'Coorg Climate-Resistant Window Joinery',
    productCount: 2,
    materialFamily: 'WPC',
    icon: 'Maximize',
  },
  {
    id: 'wpc-wall-cladding',
    name: 'WPC Wall Cladding',
    shortDesc: 'Exterior and interior weather-resistant interlocking fluted and flat planks with UV protection.',
    tagline: 'Natural Wood Look with Zero Maintenance',
    productCount: 3,
    materialFamily: 'WPC',
    icon: 'Grid',
  },
  {
    id: 'pvc-wall-panels',
    name: 'PVC Wall Panels',
    shortDesc: 'Lightweight hollow & solid decorative wall panels for living rooms, ceilings, and damp-prone walls.',
    tagline: 'Affordable Quick Makeovers for Walls & Ceilings',
    productCount: 3,
    materialFamily: 'PVC',
    icon: 'LayoutTemplate',
  },
  {
    id: 'charcoal-panels',
    name: 'Charcoal Panels',
    shortDesc: 'High-density charcoal polystyrene decorative feature panels with embossed 3D textures & metallic accents.',
    tagline: 'Luxury Statement Walls for Living & Bedrooms',
    productCount: 3,
    materialFamily: 'Acoustic & Decorative',
    icon: 'Sparkles',
  },
  {
    id: 'fluted-panels-louvers',
    name: 'Fluted Panels & Louvers',
    shortDesc: 'Interior accent louvers for TV backdrops, headboard walls, partition dividers, and reception desks.',
    tagline: 'Contemporary Architectural Ribbed Textures',
    productCount: 4,
    highlightImage: '/assets/images/product_fluted_wall_louvers_1791543325787.jpg',
    materialFamily: 'Acoustic & Decorative',
    icon: 'Columns3',
  },
  {
    id: 'pvc-marble-sheets',
    name: 'PVC Marble Sheets',
    shortDesc: 'High-gloss 3mm UV-coated stone-texture sheets mimicking Italian marble and onyx stone.',
    tagline: 'Affordable Italian Marble Elegance',
    productCount: 3,
    highlightImage: '/assets/images/product_pvc_marble_sheet_1791543338319.jpg',
    materialFamily: 'PVC',
    icon: 'Diamond',
  },
  {
    id: 'spc-vinyl-flooring',
    name: 'SPC & Vinyl Flooring',
    shortDesc: 'Stone Plastic Composite rigid core click-lock interlocking planks with IXPE sound-absorbing underlayment.',
    tagline: '100% Waterproof Heavy Traffic Flooring',
    productCount: 3,
    highlightImage: '/assets/images/product_spc_flooring_planks_1791543351612.jpg',
    materialFamily: 'Flooring',
    icon: 'Component',
  },
  {
    id: 'upvc-windows-doors',
    name: 'UPVC Windows & Doors',
    shortDesc: 'Sound-insulating multi-chamber sliding, casement and tilt-and-turn German-grade profiles.',
    tagline: 'Energy Efficient & Acoustic Noise Isolation',
    productCount: 2,
    materialFamily: 'PVC',
    icon: 'PanelTop',
  },
  {
    id: 'decorative-laminates',
    name: 'Decorative Laminates',
    shortDesc: 'High-pressure 1mm and 0.8mm laminates in suede, matte, synchronized wood pore, and high-gloss.',
    tagline: 'Resistant to Scratches, Stains and Heat',
    productCount: 3,
    materialFamily: 'Acoustic & Decorative',
    icon: 'Palette',
  },
  {
    id: 'led-profiles-accessories',
    name: 'LED Profiles & Accessories',
    shortDesc: 'Anodized aluminum diffuser channels for concealed cove, skirting, wardrobe and fluted panel lighting.',
    tagline: 'Architectural Lighting Integration',
    productCount: 2,
    materialFamily: 'Architectural Hardware',
    icon: 'Zap',
  },
  {
    id: 'artificial-grass',
    name: 'Artificial Grass',
    shortDesc: 'UV-resistant synthetic turf in 25mm, 35mm & 40mm pile heights for balconies, terrace gardens & landscape.',
    tagline: 'Lush Green Year-Round Without Watering',
    productCount: 2,
    materialFamily: 'Flooring',
    icon: 'Trees',
  },
  {
    id: 'interior-hardware-accessories',
    name: 'Interior Hardware & Accessories',
    shortDesc: 'T-profiles, edge bandings, silicone sealants, SS clips, magnetic catches, and installation hardware.',
    tagline: 'Complete Fastening & Finishing Accessories',
    productCount: 2,
    materialFamily: 'Architectural Hardware',
    icon: 'Wrench',
  },
];

export const PRODUCTS: ProductItem[] = [
  // WPC Door Frame (Vascal) & Window Frame
  {
    id: 'wpc-door-window-frame-vascal',
    name: 'WPC Door Frame (Vascal) & Window Frame',
    categoryId: 'wpc-doors-frames',
    categoryName: 'WPC Doors & Door Frames',
    description: 'Solid multi-chamber hollow-core WPC door frame (vascal) and window frame profile made of 50% plastic and 50% sawdust. Precision-extruded in a 110 mm × 55 mm cross-section that resists moisture, termites, warping, and swelling.',
    images: ['/assets/aistudio/wpc_frame_final.jpg'],
    dimensions: '110 mm (Width) × 55 mm (Thickness)',
    thickness: '55 mm',
    specifications: {
      'Composition': '50% Plastic & 50% Sawdust',
      'Size (Width × Thickness)': '110 mm (Width) × 55 mm (Thickness)',
      'Profile Type': 'Multi-chamber hollow WPC frame (Vascal)',
      'Usage': 'Door Frames (Vascal) & Window Frames',
      'Water Resistance': '100% Waterproof & Moisture Resistant',
      'Termite Resistance': '100% Termite & Borer Proof',
      'Maintenance': 'Zero rotting, warping, or swelling',
    },
    finishes: ['Dark Walnut Brown', 'Natural Wood Composite', 'PU / DUCO Paintable Surface', 'Wood Grain Foil Compatible'],
    applications: ['Door Frames (Vascal / Chaukat)', 'Window Frames', 'Bathroom & Utility Door Openings', 'Residential & Commercial Interiors'],
    features: [
      '100% Termite & Borer Proof',
      '100% Waterproof & Moisture Resistant',
      'Made of 50% Plastic and 50% Sawdust',
      'Zero Warping, Rotting or Swelling',
      'Multi-Chamber Rigid Cross-Section',
    ],
    isFeatured: true,
    priceNote: 'Contact for Price / Running Feet Rate',
  },
  // WPC Structural Pillar Post
  {
    id: 'wpc-structural-pillar-120x120',
    name: 'WPC Structural Pillar Post',
    categoryId: 'wpc-wall-cladding',
    categoryName: 'WPC Wall Cladding',
    description: 'Heavy-duty multi-chamber WPC structural pillar with a 120 mm × 120 mm square cross section. Engineered for pergolas, gates, fences, partitions, and architectural pillars with lasting resistance to moisture, termites, and outdoor weathering.',
    images: ['/assets/aistudio/wpc_pillar_final.jpg'],
    dimensions: '120 mm × 120 mm (Cross Section)',
    thickness: '120 mm Multi-Chamber Section',
    specifications: {
      'Cross Section': '120 mm × 120 mm',
      'Profile Type': 'Multi-chamber hollow WPC structural pillar',
      'Suitable For': 'Pergola, Gate, Fence, Partition & Pillars',
      'Water Resistance': '100% Waterproof & Moisture Resistant',
      'Termite Resistance': '100% Termite & Borer Proof',
      'Maintenance': 'Zero rotting, warping, or swelling',
    },
    finishes: ['Dark Walnut Brown', 'Natural Wood Composite', 'PU / DUCO Paintable Surface', 'Outdoor Weather-Coat Compatible'],
    applications: ['Pergola Posts & Beams', 'Gate Pillars & Support Columns', 'Outdoor Fencing Posts', 'Interior & Exterior Partitions', 'Architectural Pillars'],
    features: [
      '100% Termite & Borer Proof',
      '100% Waterproof & Weather Resistant',
      'For Pergola, Gate, Fence, Partition & Pillars',
      'Multi-Chamber Rigid Cross-Section',
      'Zero Rotting, Warping or Swelling',
    ],
    isFeatured: true,
    priceNote: 'Contact for Price / Running Feet Rate',
  },
  // SPC Flooring
  {
    id: 'spc-rigid-core-flooring-oak',
    name: 'Interlocking SPC Stone Plastic Composite Flooring',
    categoryId: 'spc-vinyl-flooring',
    categoryName: 'SPC & Vinyl Flooring',
    description: 'Next-generation rigid stone plastic composite flooring with built-in acoustic IXPE foam underlayment and patented click-lock locking profile. 100% impervious to standing water, making it the premier flooring for Coorg’s monsoon climate.',
    images: ['/assets/images/product_spc_flooring_planks_1791543351612.jpg'],
    dimensions: '1220 mm × 180 mm per plank',
    thickness: '5.0 mm (4.0 mm rigid core + 1.0 mm IXPE acoustic pad)',
    specifications: {
      'Wear Layer': '0.3 mm / 0.5 mm commercial grade UV polyurethane',
      'Underlayment': 'Pre-attached 1mm IXPE anti-microbial acoustic pad',
      'Locking System': 'Valinge 2G / Unilin Click-Lock (Glueless)',
      'Slip Resistance': 'R10 Certified Anti-Slip Rating',
    },
    finishes: ['Natural Bavarian Oak', 'Smoked Espresso Teak', 'Scandinavian Pale Ash', 'Rustic Chestnut', 'Heritage Walnut'],
    applications: ['Living Rooms & Bedrooms', 'Coorg Resort Cottages & Homestays', 'Boutique Offices & Cafes', 'Kitchen Floors & Passages'],
    features: ['100% Waterproof - Never Swells', 'Glueless Click-Lock DIY friendly', 'Acoustic Footstep Dampening', 'Pet & Scratch Resistant', 'Termite & Borer Immune'],
    isFeatured: true,
    priceNote: 'Contact for Price / Sq.Ft Rate',
  },
  // WPC Boards
  {
    id: 'wpc-solid-sheet-high-density',
    name: 'High-Density Solid WPC Foam Boards',
    categoryId: 'wpc-boards-sheets',
    categoryName: 'WPC Boards & Sheets',
    description: 'Direct substitute for marine plywood, calibrated blockboard, and MDF. Made from virgin polymers and agricultural wood fibers, these solid sheets can be cut, drilled, screwed, and routed on CNC machines like natural timber without warping.',
    images: ['/assets/images/hero_interior_wpc_lounge_1791543311340.jpg'],
    dimensions: '8 ft × 4 ft (2440 mm × 1220 mm)',
    thickness: '6mm, 8mm, 12mm, 16mm, 18mm, 25mm, 30mm',
    specifications: {
      'Density': '0.55 g/cm³ (Furniture Grade) to 0.70 g/cm³ (Heavy Structural)',
      'Screw Holding Strength': '> 1200 N',
      'Paintability': 'Direct PU paintable, laminate bondable, or UV printable',
      'Recyclability': '100% Eco-Friendly & Lead-Free',
    },
    finishes: ['Natural Off-White Smooth Core', 'Calibrated Sanded Face for Laminate Pasting'],
    applications: ['Modular Kitchen Base Cabinets & Under-Sink Units', 'Bathroom Vanity Carcasses', 'CNC Jali & Partition Screens', 'Wardrobe Shutters & Lofts'],
    features: ['Lifetime Termite & Borer Proof', 'Zero Swelling under Water', 'Non-Corrosive & Chemical Safe', 'Non-Toxic & Formaldehyde Free'],
    isFeatured: true,
    priceNote: 'Contact for Price / Sheet Rate',
  },
  // WPC Doors & Frames
  {
    id: 'wpc-solid-door-shutter-carved',
    name: 'Solid Extruded WPC Waterproof Doors & Chaukat Frames',
    categoryId: 'wpc-doors-frames',
    categoryName: 'WPC Doors & Door Frames',
    description: 'Monolithic extruded WPC doors and heavy-duty frame sections (Chaukat) specifically designed to withstand extreme moisture, continuous rain, and humidity. Will never rot, peel, or split even in bathroom entries or external utility gates.',
    images: ['/assets/images/gallery_coorg_resort_interior_1791543365035.jpg'],
    dimensions: 'Heights: 78", 81", 84" | Widths: 27", 30", 32", 36"',
    thickness: '30 mm & 35 mm Solid Core Shutter | 4"×2.5" & 5"×2.5" Frames',
    specifications: {
      'Structure': 'Monolithic solid extrusion with internal structural ribbing',
      'Hinge Screwing': 'Solid screw holding edge with reinforcement',
      'Moisture Swelling': '0.00% Dimensional variance',
      'Paint Finish': 'Compatible with DUCO, PU enamel, or factory wood foils',
    },
    finishes: ['Raw White (Paintable)', 'Teak Texture Foil', 'Rosewood Emboss', 'Grey Contemporary Laminate'],
    applications: ['Bathroom & Toilet Doors', 'Resort Balcony & Veranda Entries', 'Main Bedroom Doors', 'Terrace & Utility Exits'],
    features: ['Never Warps or Decays', 'Borer & Termite Proof for Life', 'Weatherproof in Heavy Rains', 'Heavy Weight Solid Feel'],
    isFeatured: true,
    priceNote: 'Contact for Price / Piece Rate',
  },
  // Charcoal Panels
  {
    id: 'charcoal-designer-feature-panel',
    name: 'Charcoal Polystyrene 3D Textured Panels',
    categoryId: 'charcoal-panels',
    categoryName: 'Charcoal Panels',
    description: 'High-density polystyrene and activated charcoal composite panels with intricate 3D architectural profiles, brushed bronze inlays, and deep textured reliefs. Creates dramatic statement walls in modern living spaces.',
    images: ['/assets/images/product_fluted_wall_louvers_1791543325787.jpg'],
    dimensions: '2900 mm × 120 mm / 150 mm',
    thickness: '12 mm to 18 mm 3D Relief',
    specifications: {
      'Composition': '70% Polystyrene + 30% Bamboo Charcoal Powder',
      'Features': 'Anti-bacterial, Odor neutralizing, Moisture repellent',
      'Joinery': 'Ship-lap concealed nail & adhesive locking',
    },
    finishes: ['Anthracite Charcoal with Rose Gold Inlay', 'Brushed Titanium & Champagne', 'Dark Slate Concrete', 'Midnight Gold Line'],
    applications: ['Master Bed Back Wall', 'Living Room Foyer Entrances', 'Dining Accent Walls', 'Cinema Room Acoustic Accents'],
    features: ['High-Impact 3D Visual Depth', 'Built-in Metallic Accent Strips', 'Lightweight & Easy Hanging', 'Zero Painting Needed'],
    isFeatured: false,
    priceNote: 'Contact for Price / Strip Rate',
  },
  // WPC Wall Cladding
  {
    id: 'wpc-exterior-fluted-cladding',
    name: 'Weather-Proof WPC Exterior & Interior Cladding Planks',
    categoryId: 'wpc-wall-cladding',
    categoryName: 'WPC Wall Cladding',
    description: 'Co-extruded composite cladding with a 360-degree protective outer shield against UV solar degradation, heavy monsoon downpours, and temperature swings. Gives building facades and balconies an authentic rich timber appearance.',
    images: ['/assets/images/hero_interior_wpc_lounge_1791543311340.jpg'],
    dimensions: '2900 mm × 150 mm × 21 mm',
    thickness: '21 mm Interlocking Plank',
    specifications: {
      'Protection': 'Co-extruded ASA polymer armor shell',
      'UV Resistance': 'Delta E < 3 over 10 years weathering',
      'Fastening': 'Stainless steel starter and intermediate hidden clips',
    },
    finishes: ['Antique Teak', 'Ipe Brazilian Walnut', 'Charcoal Modern', 'Weathered Cedar', 'Silver Birch'],
    applications: ['Exterior Building Elevations', 'Balcony Ceilings & Soffits', 'Resort Cottage Verandas', 'Garden Boundary Screens'],
    features: ['360° Armor Cap Layer', 'Resists Coorg Heavy Rains', 'No Annual Varnish or Painting', 'Hidden Fastener System'],
    isFeatured: true,
    priceNote: 'Contact for Price / Sq.Ft Rate',
  },
  // PVC Wall Panels
  {
    id: 'pvc-tongue-groove-wall-panel',
    name: 'Seamless Hollow-Core PVC Wall & Ceiling Panels',
    categoryId: 'pvc-wall-panels',
    categoryName: 'PVC Wall Panels',
    description: 'Budget-friendly, ultra-lightweight tongue-and-groove PVC panels designed to cover seepage-prone masonry walls and false ceilings. Fast installation over GI framework or direct wooden battening.',
    images: ['/assets/images/product_pvc_marble_sheet_1791543338319.jpg'],
    dimensions: '10 ft × 10 inch (3000 mm × 250 mm)',
    thickness: '8.0 mm & 9.0 mm Hollow Core',
    specifications: {
      'Structure': 'Internal cellular honeycomb ribbing',
      'Thermal Insulation': 'Air pockets reduce room temperature variation',
      'Joint': 'Interlocking tongue and groove',
    },
    finishes: ['High-Gloss White Sparkle', 'Golden Teak Woodgrain', 'Maple Linear Flow', 'Grey Fabric Texture'],
    applications: ['Damp & Seepage Affected Walls', 'False Ceilings in Living & Dining', 'Commercial Offices & Clinics', 'Kitchen & Utility Ceilings'],
    features: ['Eliminates Wall Seepage Visuals', 'Lightweight for False Ceilings', 'Zero Painting Required', 'Wipes Clean with Damp Cloth'],
    isFeatured: false,
    priceNote: 'Contact for Price / Panel Rate',
  },
  // WPC Window Frames
  {
    id: 'wpc-engineered-window-frames',
    name: 'Solid Extruded WPC Window Sub-Frames & Casements',
    categoryId: 'wpc-window-frames',
    categoryName: 'WPC Window Frames',
    description: 'Precision dimensioned WPC window frames designed to accommodate standard glass panes, grill fixtures, and aluminum/UPVC casements. Eliminates the rotting, swelling, and jamming common with wooden window sills during wet hill seasons.',
    images: ['/assets/images/hero_interior_wpc_lounge_1791543311340.jpg'],
    dimensions: 'Custom lengths: 4" × 2.5" and 5" × 2.5" profiles',
    thickness: 'Solid extruded sections',
    specifications: {
      'Material': 'Virgin Polypropylene and fine wood particulate composite',
      'Hardware Compatibility': 'Accepts standard screw fixing for friction stays and handles',
      'Water Absorption': '< 0.1%',
    },
    finishes: ['Raw Solid White (PU Paintable)', 'Wood Embossed Texture'],
    applications: ['Residential Window Openings', 'Resort Villa Windows', 'High Rainfall Elevation Openings'],
    features: ['Never Jams in Rainy Seasons', 'Termite Proof', 'Can be Painted to Match Interiors', 'Zero Rotting'],
    isFeatured: false,
    priceNote: 'Contact for Price / Running Feet Rate',
  },
  // Decorative Laminates
  {
    id: 'decorative-laminates-1mm',
    name: 'Architectural 1mm High-Pressure Decorative Laminates',
    categoryId: 'decorative-laminates',
    categoryName: 'Decorative Laminates',
    description: 'European-inspired 1mm thick HPL sheets featuring synchronized wood pore textures, soft matte anti-fingerprint surfaces, and solid architectural palettes. Bonds seamlessly with WPC boards, plywood, and MDF.',
    images: ['/assets/images/product_fluted_wall_louvers_1791543325787.jpg'],
    dimensions: '8 ft × 4 ft (2440 mm × 1220 mm)',
    thickness: '1.0 mm & 0.8 mm High Pressure Laminate',
    specifications: {
      'Base': 'Specially treated kraft paper with thermosetting melamine resin',
      'Resistance': 'Heat resistant up to 180°C, Stain resistant to tea/coffee/chemicals',
      'Surface': 'Zero Gloss Suede, Synchronized Wood Pore, Zero-Fingerprint Matte',
    },
    finishes: ['Smoked Oak Texture', 'Nordic Light Pine', 'Concrete Slate Gray', 'Warm Cashmere Matte', 'Midnight Navy Soft'],
    applications: ['Kitchen Cabinets & Overhead Units', 'Wardrobes & Dressing Tables', 'Office Desks & Study Tables', 'Door Paneling'],
    features: ['Anti-Fingerprint Technology', 'Scratch & Abrasion Resistant', 'Color Fastness to Light', 'Easy Clean Surface'],
    isFeatured: false,
    priceNote: 'Contact for Price / Sheet Rate',
  },
  // LED Profiles
  {
    id: 'architectural-aluminum-led-profiles',
    name: 'Anodized Aluminum LED Profile Channels with Milky Diffusers',
    categoryId: 'led-profiles-accessories',
    categoryName: 'LED Profiles & Accessories',
    description: 'Precision extruded aluminum channels designed for concealed cove lighting, flush-recessed fluted panel strip lighting, staircase step nosing, and skirting illumination with spotless light distribution.',
    images: ['/assets/images/hero_interior_wpc_lounge_1791543311340.jpg'],
    dimensions: 'Available in 2-meter & 3-meter straight lengths',
    thickness: 'Various depths: 7mm, 15mm, 35mm channel width',
    specifications: {
      'Alloy': '6063-T5 Architectural Anodized Aluminum',
      'Diffuser Cover': 'UV-stabilized Opal Polycarbonate (Dot-Free diffusion)',
      'Mounting': 'Recessed wings, Surface mount clips, Corner 90°',
    },
    finishes: ['Anodized Matte Silver', 'Matte Black Architectural', 'Pure White Powder Coated'],
    applications: ['Concealed Under-Cabinet Lighting', 'Fluted Wall Panel Light Channels', 'Ceiling Shadow-Line Coves', 'Wardrobe Sensor Lighting'],
    features: ['Flawless Dotless Glow', 'Efficient Heat Sinking for LED Strips', 'Snap-on Frosted Diffuser', 'Sleek Minimalist Look'],
    isFeatured: false,
    priceNote: 'Contact for Price / Meter Rate',
  },
  // Artificial Grass
  {
    id: 'premium-artificial-turf-grass',
    name: 'Four-Tone Natural Synthetic Landscape Grass (35mm / 40mm)',
    categoryId: 'artificial-grass',
    categoryName: 'Artificial Grass',
    description: 'Lush 4-tone synthetic grass featuring dual green straight yarn and curly thatch yarn mimicking fresh natural lawn. Built-in drainage perforations prevent water puddling during heavy rainfall.',
    images: ['/assets/images/gallery_coorg_resort_interior_1791543365035.jpg'],
    dimensions: 'Roll width: 2 meters (6.5 ft) × Custom Lengths',
    thickness: '25mm, 35mm, and 40mm Pile Heights',
    specifications: {
      'Yarn Type': 'UV-Treated Polyethylene straight yarn + Polypropylene curly thatch',
      'Gauge & Density': '3/8 inch gauge, ~18,900 tufts/m²',
      'Backing': 'Dual-layer reinforced latex backing with drainage holes',
    },
    finishes: ['Lush 4-Tone Autumn Green', 'Vibrant Spring Forest Green'],
    applications: ['Apartment Balconies & Verandas', 'Terrace Gardens & Patios', 'Resort Walkways & Courtyards', 'Indoor Play & Café Areas'],
    features: ['UV Stabilized Against Sun Fading', 'Self-Draining Perforated Backing', 'Soft & Safe for Barefoot & Pets', 'Zero Mowing or Watering'],
    isFeatured: false,
    priceNote: 'Contact for Price / Sq.Ft Rate',
  },
  // UPVC Windows
  {
    id: 'upvc-sliding-casement-systems',
    name: 'Multi-Chamber UPVC Sliding & Casement Window Systems',
    categoryId: 'upvc-windows-doors',
    categoryName: 'UPVC Windows & Doors',
    description: 'High-performance multi-chamber UPVC profile systems engineered with galvanized steel reinforcements and EPDM rubber weather stripping. Delivers exceptional acoustic isolation and stops cold draughts.',
    images: ['/assets/images/hero_interior_wpc_lounge_1791543311340.jpg'],
    dimensions: 'Custom fabricated to site measurement',
    thickness: '60mm & 80mm Multi-chamber frames',
    specifications: {
      'Reinforcement': '1.5mm galvanized iron steel lining inside chamber',
      'Glazing Option': 'Single 5mm/6mm toughened or 20mm DGU double glazed unit',
      'Hardware': 'Multi-point safety locking mechanism with smooth nylon rollers',
    },
    finishes: ['Pristine Classic White', 'Golden Oak Woodgrain Foil', 'Dark Anthracite Grey'],
    applications: ['Living & Bedroom Window Walls', 'Balcony French Sliding Openings', 'High-Wind Hilltop Villas'],
    features: ['Reduces External Noise by up to 35 dB', 'Watertight Against Rainstorms', 'Zero Rusting or Corrosion', 'Smooth Whispering Slide Action'],
    isFeatured: false,
    priceNote: 'Contact for Price / Custom Quote',
  },
  // Interior Hardware & Accessories
  {
    id: 'wpc-trim-joint-profiles-accessories',
    name: 'Architectural Edge Trims, T-Mouldings & Installation Hardware',
    categoryId: 'interior-hardware-accessories',
    categoryName: 'Interior Hardware & Accessories',
    description: 'Complete range of finishing accessories including aluminum T-profiles, L-angles, PVC marble sheet edge covers, stainless steel starter clips, and structural polymer sealants needed for clean, professional finishes.',
    images: ['/assets/images/product_spc_flooring_planks_1791543351612.jpg'],
    dimensions: 'Standard 8 ft and 10 ft lengths',
    thickness: 'Profiles matching 3mm marble sheets, 8mm panels, and 22mm louvers',
    specifications: {
      'Material Options': 'Brushed Aluminum Alloy, Stainless Steel 304, Solid PVC',
      'Coating': 'PVD Titanium Plating (Gold, Rose Gold, Black, Chrome)',
    },
    finishes: ['PVD Mirror Gold', 'PVD Brushed Rose Gold', 'Matte Black Anodized', 'Silver Chrome'],
    applications: ['Marble Sheet Joint Transitions', 'Fluted Panel Edge Terminations', 'Flooring Expansion Joints', 'Skirting Top Finishing'],
    features: ['PVD Long-Lasting Luster', 'Conceals Expansion Gaps', 'Clean Architectural Lines', 'Easy Snap or Glue Fit'],
    isFeatured: false,
    priceNote: 'Contact for Price / Piece Rate',
  },
];

export interface InspirationItem {
  id: string;
  title: string;
  spaceType: 'Living' | 'Bedroom' | 'Commercial & Hospitality' | 'Ceiling & Partition';
  description: string;
  image: string;
  featuredMaterials: string[];
  locationNote: string;
}

export const INSPIRATION_GALLERY: InspirationItem[] = [
  {
    id: 'insp-1',
    title: 'Architectural Living Room with Fluted Teak Cladding',
    spaceType: 'Living',
    description: 'Floor-to-ceiling WPC fluted louvers paired with integrated warm LED strip channels and neutral stone backdrop. Delivers acoustic balance and visual rhythm in a contemporary hilltop home.',
    image: '/assets/images/hero_interior_wpc_lounge_1791543311340.jpg',
    featuredMaterials: ['WPC Fluted Louvers (Teak)', 'LED Aluminum Profile Channels', 'WPC Base Board'],
    locationNote: 'Contemporary Residence Concept, Kushalnagar, Kodagu',
  },
  {
    id: 'insp-2',
    title: 'Coorg Coffee Estate Resort Villa Suite',
    spaceType: 'Commercial & Hospitality',
    description: 'Rich timber-textured WPC ceiling beams and acoustic fluted headboard panelling overlooking misty plantation valleys. 100% moisture-proof interior that never molds or rots in high humidity.',
    image: '/assets/images/gallery_coorg_resort_interior_1791543365035.jpg',
    featuredMaterials: ['WPC Ceiling Beams', 'Waterproof SPC Rigid Core Flooring', 'Charcoal Acoustic Feature Wall'],
    locationNote: 'Luxury Plantation Villa, Coorg / Kodagu',
  },
  {
    id: 'insp-3',
    title: 'Italian Calacatta High-Gloss Marble Feature Wall',
    spaceType: 'Living',
    description: 'Full-height 8x4 PVC marble sheet with bookmatched gold and grey veining and brushed champagne gold edge trims. Luxurious Italian stone finish at a fraction of natural stone weight and cost.',
    image: '/assets/images/product_pvc_marble_sheet_1791543338319.jpg',
    featuredMaterials: ['3mm UV PVC Marble Sheet (Calacatta Gold)', 'PVD Champagne Gold Edge Trims'],
    locationNote: 'Modern Penthouse Living Room',
  },
  {
    id: 'insp-4',
    title: 'Warm Natural Oak Waterproof Flooring Layout',
    spaceType: 'Bedroom',
    description: 'Interlocking SPC stone composite planks with authentic embossed-in-register wood grain. Provides a warm, quiet barefoot feel while resisting spilled liquids and monsoon dampness completely.',
    image: '/assets/images/product_spc_flooring_planks_1791543351612.jpg',
    featuredMaterials: ['5mm SPC Click-Lock Flooring (Natural Oak)', 'Matching Floor Reducer & Skirting'],
    locationNote: 'Master Bedroom Suite',
  },
  {
    id: 'insp-5',
    title: 'Bespoke Fluted Louver & Charcoal Accent Wall',
    spaceType: 'Ceiling & Partition',
    description: 'Two-tone contrast between warm natural teak fluted louvers and charcoal acoustic foam panels, creating spatial zoning between living and dining without blocking light.',
    image: '/assets/images/product_fluted_wall_louvers_1791543325787.jpg',
    featuredMaterials: ['WPC Fluted Wall Louvers', 'Charcoal Polystyrene Feature Strip'],
    locationNote: 'Dining Partition Concept',
  },
];

export const FAQS = [
  {
    question: 'Why are WPC and PVC materials superior for homes in Coorg / Kodagu?',
    answer: 'Kodagu experiences high rainfall, heavy mist, and prolonged moisture. Traditional plywood and solid wood absorb humidity, swell, peel, and become susceptible to white ants (termites) and wood-boring insects. WPC (Wood Plastic Composite) and PVC products are 100% waterproof and termite-proof by composition—they do not rot, swell, or warp even when submerged in water.',
  },
  {
    question: 'Do you offer direct customer assistance and sample inspection at your showroom?',
    answer: 'Yes! Visitors, interior designers, homeowners, and contractors are welcome to inspect physical material swatches, feel surface textures (such as embossed fluted louvers, real SPC grain, and high-gloss PVC marble sheets), and discuss technical measurements with our team in Kudlur, Kushalnagar, Kodagu.',
  },
  {
    question: 'How do I get pricing and a quotation for my project?',
    answer: 'Since interior requirements vary widely in terms of square footage, thicknesses, and finishes, we provide tailored quotes. Simply click the "Enquire on WhatsApp" button next to any product, or contact us through our enquiry form with your approximate dimensions or material list. We will send you the latest rate cards and availability right away.',
  },
  {
    question: 'Can WPC boards be worked on with standard carpentry tools?',
    answer: 'Absolutely. WPC boards can be sawn, routed, planed, drilled, screwed, and nailed using standard woodworking tools that carpenters already own. They can also be routed on CNC machines for intricate jali screens or edge-banded for modular kitchen cabinets.',
  },
  {
    question: 'What is SPC flooring and how does it compare to laminate or tiles?',
    answer: 'SPC (Stone Plastic Composite) consists of natural limestone powder and virgin stabilizers. Unlike traditional wooden laminate flooring which swells when wet, SPC is 100% waterproof. Unlike cold ceramic tiles, SPC feels warm and resilient underfoot, features a pre-attached acoustic pad, and locks together cleanly without messy cement mortar.',
  },
  {
    question: 'Do you supply materials for bulk builder projects, resorts, and homestays?',
    answer: 'Yes, Kshiti Enterprises regularly collaborates with resort owners, homestay developers, civil contractors, and architects across Kudlur, Kushalnagar, Madikeri, Somwarpet, and greater Karnataka. We provide wholesale bulk estimates and prompt material logistics.',
  },
];
