import React from 'react';
import {
  Layers,
  DoorClosed,
  Maximize,
  Grid,
  LayoutTemplate,
  Sparkles,
  Columns3,
  Diamond,
  Component,
  PanelTop,
  Palette,
  Zap,
  Trees,
  Wrench,
  ArrowRight,
} from 'lucide-react';
import { PRODUCT_CATEGORIES, ProductCategory } from '../data/products';

interface CategoryHighlightsProps {
  onSelectCategory: (categoryId: string) => void;
}

const CATEGORY_ICONS: Record<string, React.FC<{ className?: string }>> = {
  Layers,
  DoorClosed,
  Maximize,
  Grid,
  LayoutTemplate,
  Sparkles,
  Columns3,
  Diamond,
  Component,
  PanelTop,
  Palette,
  Zap,
  Trees,
  Wrench,
};

export const CategoryHighlights: React.FC<CategoryHighlightsProps> = ({
  onSelectCategory,
}) => {
  return (
    <section id="categories" className="py-20 sm:py-24 bg-concrete-50">
      <div className="container-x">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="eyebrow">01 / What we supply</p>
            <h2 className="mt-4 h-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] text-char-950">
              Fourteen systems.{' '}
              <span className="text-signal-700">One showroom.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-char-600 max-w-2xl leading-relaxed">
              From structural termite-proof WPC boards and solid door frames to fluted wall louvers, high-gloss PVC marble, and click-lock SPC flooring.
            </p>
          </div>

          <a href="#catalogue" className="btn btn-ghost">
            <span>Browse Full Schedule</span>
            <ArrowRight className="size-5" aria-hidden="true" />
          </a>
        </div>

        {/* Keystone Contiguous 2px Border Grid */}
        <ul className="mt-12 grid gap-0.5 border-2 border-char-900 bg-char-900 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PRODUCT_CATEGORIES.map((cat: ProductCategory, index: number) => {
            const IconComponent = CATEGORY_ICONS[cat.icon] || Layers;
            const num = String(index + 1).padStart(2, '0');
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
                  {cat.materialFamily} · {cat.productCount} variants
                </p>

                <button
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="mt-4 inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.1em] text-char-950 uppercase text-left after:absolute after:inset-0"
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

          {/* Architectural Fill Cell when 14 items sit on 4-column desktop (2 remaining slots) */}
          <li className="hidden xl:flex xl:col-span-2 flex-col justify-between bg-char-950 text-white p-8">
            <div>
              <p className="spec text-signal-400">Direct Showroom Access</p>
              <h3 className="mt-3 h-display text-3xl sm:text-4xl leading-[0.95] text-white">
                Compare Physical Cross-Sections in Kudlur
              </h3>
              <p className="mt-3 text-sm text-concrete-300 max-w-md leading-relaxed">
                Inspect board densities, door frame wall thickness, and surface laminates in person before placing an order for your site.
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
