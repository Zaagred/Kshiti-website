import React from 'react';
import {
  Layers,
  DoorClosed,
  Columns3,
  Grid,
  Maximize,
  Home,
  Component,
  ArrowRight,
} from 'lucide-react';
import { PRODUCTS, ProductItem } from '../data/products';

interface CategoryHighlightsProps {
  onSelectCategory: (categoryId: string) => void;
}

interface SupplyCategory {
  id: string;
  name: string;
  shortDesc: string;
  icon: React.FC<{ className?: string }>;
  match: (p: ProductItem) => boolean;
}

const SUPPLY_CATEGORIES: SupplyCategory[] = [
  {
    id: 'doors-and-windows',
    name: 'Doors and Windows',
    shortDesc:
      'Multi-chamber WPC door frames (vascal), villa main door frames, and French window shutter profiles built to resist moisture and termites.',
    icon: DoorClosed,
    match: (p) => p.categoryName === 'Doors and Windows',
  },
  {
    id: 'beams-and-columns',
    name: 'Beams and Columns',
    shortDesc:
      'Heavy-duty 120×120 mm pillar posts and 100×50 mm beam sections for pergolas, gates, fences, partitions, railings, and architectural pillars.',
    icon: Columns3,
    match: (p) => p.categoryName === 'Beams and Columns',
  },
  {
    id: 'cladding',
    name: 'Cladding',
    shortDesc:
      'Fluted 220×25 mm panels, slim 25×12 mm and wide 150×12 mm woodgrain planks, and dual-use roofing & cladding tiles for walls and ceilings.',
    icon: Grid,
    match: (p) => ['Wall Cladding', 'Cladding', 'Roofing & Cladding'].includes(p.categoryName),
  },
  {
    id: 'decking',
    name: 'Decking',
    shortDesc:
      'Anti-slip grooved round-hole 150×25 mm WPC decking planks suited for swimming pool decks, stairs, gates, wall cladding, and partitions.',
    icon: Layers,
    match: (p) => p.categoryName === 'Decking',
  },
  {
    id: 'railings-and-fence',
    name: 'Railings and Fence',
    shortDesc:
      '50 mm diameter hollow WPC tubes with 5 mm wall thickness for durable railings, louvers, boundary fences, and interior accents.',
    icon: Maximize,
    match: (p) => p.categoryName === 'Railings and Fence',
  },
  {
    id: 'roofing',
    name: 'Roofing',
    shortDesc:
      'Interlocking Dark Brown 150×25 mm WPC roofing tiles engineered for dual use across pitched roofs and weather-exposed exterior wall cladding.',
    icon: Home,
    match: (p) => p.categoryName.includes('Roofing'),
  },
  {
    id: 'flooring',
    name: 'Flooring',
    shortDesc:
      'Solid interlocking 300×15 mm WPC boards designed for interior flooring, stairs, wall panels, and matching skirting with zero swelling.',
    icon: Component,
    match: (p) => p.categoryName === 'Flooring',
  },
];

export const CategoryHighlights: React.FC<CategoryHighlightsProps> = ({
  onSelectCategory,
}) => {
  return (
    <section id="categories" className="py-20 sm:py-24 bg-concrete-50">
      <div className="container-x">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="eyebrow">03 / What we supply</p>
            <h2 className="mt-4 h-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] text-char-950">
              Seven WPC ranges.{' '}
              <span className="text-signal-700">One showroom.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-char-600 max-w-2xl leading-relaxed">
              Door and window frames, structural beams and columns, fluted wall cladding, outdoor decking, railings, roofing tiles, and interlocking flooring.
            </p>
          </div>

          <a href="#catalogue" className="btn btn-ghost">
            <span>Browse Full Schedule</span>
            <ArrowRight className="size-5" aria-hidden="true" />
          </a>
        </div>

        {/* Keystone Contiguous 2px Border Grid (7 categories + 1 showroom CTA = 8 balanced cells) */}
        <ul className="mt-12 grid gap-0.5 border-2 border-char-900 bg-char-900 sm:grid-cols-2 lg:grid-cols-4">
          {SUPPLY_CATEGORIES.map((cat, index) => {
            const IconComponent = cat.icon;
            const num = String(index + 1).padStart(2, '0');
            const count = PRODUCTS.filter(cat.match).length;

            return (
              <li
                key={cat.id}
                className="group relative flex flex-col bg-concrete-50 p-6 transition-colors duration-200 hover:bg-white"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center bg-char-900 text-signal-500 transition-colors duration-200 group-hover:bg-signal-500 group-hover:text-white">
                    <IconComponent className="size-6" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-sm text-char-600 tabular-nums">
                    {num}
                  </span>
                </div>

                <h3 className="mt-6 h-display text-2xl leading-none text-char-950 group-hover:text-signal-700 transition-colors">
                  {cat.name}
                </h3>

                <p className="mt-3 flex-1 text-sm text-char-600 leading-relaxed line-clamp-3">
                  {cat.shortDesc}
                </p>

                <p className="mt-5 spec text-char-600">
                  WPC · {count} {count === 1 ? 'profile' : 'profiles'}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="mt-4 inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.1em] text-char-950 uppercase text-left after:absolute after:inset-0 cursor-pointer"
                >
                  <span>Explore Range</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}

          {/* 8th Balanced Cell — Direct Showroom Access CTA */}
          <li className="flex flex-col justify-between bg-char-950 text-white p-6">
            <div>
              <p className="spec text-signal-400">Direct Showroom Access</p>
              <h3 className="mt-4 h-display text-2xl sm:text-3xl leading-[0.95] text-white">
                Compare Physical Cross-Sections in Kudlur
              </h3>
              <p className="mt-3 text-sm text-concrete-300 leading-relaxed">
                Inspect frame wall thickness, fluted textures, and both colour options in person before ordering for your site.
              </p>
            </div>
            <div className="mt-6">
              <a href="#contact" className="btn btn-signal text-sm py-2.5 px-5">
                <span>Book Showroom Visit</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};
