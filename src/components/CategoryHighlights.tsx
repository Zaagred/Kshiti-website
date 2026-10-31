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
  FolderOpen
} from 'lucide-react';
import { PRODUCT_CATEGORIES, ProductCategory } from '../data/products';

interface CategoryHighlightsProps {
  onSelectCategory: (categoryId: string) => void;
}

// Icon mapper for categories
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
    <section id="categories" className="py-20 bg-slate-50/70 border-y border-slate-100">
      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 mb-2">
              <span>Comprehensive Product Portfolio</span>
              <span aria-hidden="true">·</span>
              <span>14 Specialised Ranges</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
              Engineered Materials for Every Interior Surface
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              From heavy-duty termite-proof WPC boards to luxury high-gloss PVC marble sheets and waterproof SPC floors, explore materials crafted for durability and aesthetics.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2 text-xs text-slate-500 font-medium">
            <FolderOpen className="w-4 h-4 text-orange-500" />
            <span>Select any category to filter catalogue</span>
          </div>
        </div>

        {/* 14 Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 xl:gap-6">
          {PRODUCT_CATEGORIES.map((cat: ProductCategory) => {
            const IconComponent = CATEGORY_ICONS[cat.icon] || Layers;
            return (
              <div
                key={cat.id}
                className="group relative bg-white rounded-xl p-5 border border-slate-200/80 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Motion Graphic Shimmer sweep on hover */}
                <div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-100/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none"
                  aria-hidden="true"
                />
                <div>
                  {/* Top Bar with Icon & Material Family Tag */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-red-600 group-hover:to-orange-500 group-hover:text-white transition-all">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400 group-hover:text-orange-600 transition-colors">
                      {cat.materialFamily}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-orange-600 transition-colors mb-1.5">
                    {cat.name}
                  </h3>
                  <div className="text-[12px] font-medium text-orange-600/90 mb-2">
                    {cat.tagline}
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-3">
                    {cat.shortDesc}
                  </p>
                </div>

                {/* Bottom Action */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-medium">
                    {cat.productCount} item variants
                  </span>
                  <button
                    onClick={() => onSelectCategory(cat.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:text-orange-700 transition-colors group-hover:translate-x-0.5"
                  >
                    Explore Category
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
