import React, { useState, useMemo } from 'react';
import { Search, X, MessageCircle, ArrowUpRight, Check, ArrowRight } from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES, ProductItem } from '../data/products';
import { getWhatsAppUrl } from '../data/businessConfig';

interface ProductCatalogueProps {
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string | null) => void;
  onOpenProductDetail: (product: ProductItem) => void;
  onOpenEnquiryModal: () => void;
}

const APPLICATION_FILTERS = [
  { id: 'All', label: 'All Uses' },
  { id: 'door-window', label: 'Door & Window' },
  { id: 'wall-ceiling', label: 'Wall & Ceiling' },
  { id: 'outdoor-gate', label: 'Outdoor & Gate' },
  { id: 'flooring-stair', label: 'Flooring & Stair' },
] as const;

type ApplicationFilterId = (typeof APPLICATION_FILTERS)[number]['id'];

const CATALOGUE_CATEGORIES = [
  { id: 'doors-and-windows', label: 'Doors and Windows', match: (p: ProductItem) => p.categoryName === 'Doors and Windows' },
  { id: 'beams-and-columns', label: 'Beams and Columns', match: (p: ProductItem) => p.categoryName === 'Beams and Columns' },
  { id: 'cladding', label: 'Cladding', match: (p: ProductItem) => ['Wall Cladding', 'Cladding', 'Roofing & Cladding'].includes(p.categoryName) },
  { id: 'decking', label: 'Decking', match: (p: ProductItem) => p.categoryName === 'Decking' },
  { id: 'railings-and-fence', label: 'Railings and Fence', match: (p: ProductItem) => p.categoryName === 'Railings and Fence' },
  { id: 'roofing', label: 'Roofing', match: (p: ProductItem) => p.categoryName.includes('Roofing') },
  { id: 'flooring', label: 'Flooring', match: (p: ProductItem) => p.categoryName === 'Flooring' },
] as const;

function matchesApplicationFilter(p: ProductItem, filterId: ApplicationFilterId): boolean {
  if (filterId === 'All') return true;
  const hay = `${p.name} ${p.categoryName} ${p.applications.join(' ')}`.toLowerCase();
  switch (filterId) {
    case 'door-window':
      return hay.includes('door') || hay.includes('window') || hay.includes('vascal') || hay.includes('shutter');
    case 'wall-ceiling':
      return hay.includes('wall') || hay.includes('ceiling') || hay.includes('auditorium') || hay.includes('cladding') || hay.includes('fluted');
    case 'outdoor-gate':
      return hay.includes('pergola') || hay.includes('gate') || hay.includes('fence') || hay.includes('pool') || hay.includes('railing') || hay.includes('exterior') || hay.includes('roof');
    case 'flooring-stair':
      return hay.includes('flooring') || hay.includes('stair') || hay.includes('deck') || hay.includes('skirting');
    default:
      return true;
  }
}

export const ProductCatalogue: React.FC<ProductCatalogueProps> = ({
  selectedCategoryId,
  onSelectCategory,
  onOpenProductDetail,
  onOpenEnquiryModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedApplication, setSelectedApplication] = useState<ApplicationFilterId>('All');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of CATALOGUE_CATEGORIES) {
      counts[cat.id] = PRODUCTS.filter(cat.match).length;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (selectedCategoryId) {
        const catalogueCat = CATALOGUE_CATEGORIES.find((c) => c.id === selectedCategoryId);
        if (catalogueCat) {
          if (!catalogueCat.match(p)) return false;
        } else if (p.categoryId !== selectedCategoryId) {
          return false;
        }
      }

      if (!matchesApplicationFilter(p, selectedApplication)) {
        return false;
      }

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const inName = p.name.toLowerCase().includes(query);
        const inCategory = p.categoryName.toLowerCase().includes(query);
        const inDesc = p.description.toLowerCase().includes(query);
        const inDims = p.dimensions.toLowerCase().includes(query) || p.thickness.toLowerCase().includes(query);
        const inSpecs = Object.values(p.specifications).some((v) => v.toLowerCase().includes(query));
        const inFinishes = p.finishes.some((f) => f.toLowerCase().includes(query));
        const inApps = p.applications.some((a) => a.toLowerCase().includes(query));
        return inName || inCategory || inDesc || inDims || inSpecs || inFinishes || inApps;
      }

      return true;
    });
  }, [selectedCategoryId, selectedApplication, searchQuery]);

  const activeCategoryLabel = useMemo(() => {
    if (!selectedCategoryId) return null;
    const cat = CATALOGUE_CATEGORIES.find((c) => c.id === selectedCategoryId);
    if (cat) return cat.label;
    return PRODUCT_CATEGORIES.find((c) => c.id === selectedCategoryId)?.name ?? null;
  }, [selectedCategoryId]);

  return (
    <section id="catalogue" className="py-20 sm:py-24 bg-white border-y-2 border-char-900">
      <div className="container-x">
        {/* Section Heading */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <p className="eyebrow">02 / Material Schedule</p>
            <h2 className="mt-4 h-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] text-char-950">
              Architectural Specifications{' '}
              <span className="text-signal-700">&amp; Finishes.</span>
            </h2>
            <p className="mt-4 text-base text-char-600 leading-relaxed max-w-2xl">
              Inspect verified thickness tolerances, dimensions, and surface finishes. Direct WhatsApp pricing available on every line item.
            </p>
          </div>

          <div className="spec text-char-600">
            {filteredProducts.length} of {PRODUCTS.length} profiles shown
          </div>
        </div>

        {/* Architectural Search & Filter Toolbar */}
        <div className="border-2 border-char-900 bg-concrete-50 p-5 sm:p-6 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Search Input */}
            <div className="lg:col-span-5 relative">
              <Search
                className="size-4 text-char-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search product, size, or use (e.g. door frame, decking, 120mm)..."
                aria-label="Search materials catalogue"
                className="w-full pl-10 pr-10 py-2.5 text-sm bg-white border-2 border-concrete-300 focus:border-char-900 focus:outline-none text-char-950 placeholder:text-char-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-char-500 hover:text-char-950"
                  aria-label="Clear search"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            {/* Application Use Filter */}
            <div className="lg:col-span-7 flex flex-wrap items-center gap-1.5 lg:justify-end">
              {APPLICATION_FILTERS.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setSelectedApplication(app.id)}
                  data-active={selectedApplication === app.id ? 'true' : 'false'}
                  className="chip text-xs py-2 px-3"
                >
                  {app.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Category Filter Strip */}
          <div className="mt-4 pt-4 border-t border-concrete-300 flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => onSelectCategory(null)}
              data-active={selectedCategoryId === null ? 'true' : 'false'}
              className="chip text-xs py-1.5 px-3 shrink-0"
            >
              All ({PRODUCTS.length})
            </button>

            {CATALOGUE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id === selectedCategoryId ? null : cat.id)}
                data-active={selectedCategoryId === cat.id ? 'true' : 'false'}
                className="chip text-xs py-1.5 px-3 shrink-0"
              >
                {cat.label} ({categoryCounts[cat.id]})
              </button>
            ))}
          </div>
        </div>

        {/* Active Filter Status Line */}
        {(selectedCategoryId || selectedApplication !== 'All' || searchQuery) && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-2 border-signal-500 bg-concrete-50 px-4 py-3 mb-8 text-xs">
            <div className="font-mono text-char-800">
              Showing <strong className="text-signal-700">{filteredProducts.length}</strong> matching profiles
              {activeCategoryLabel && (
                <span> · Category: <strong>{activeCategoryLabel}</strong></span>
              )}
              {selectedApplication !== 'All' && (
                <span>
                  {' '}· Use:{' '}
                  <strong>
                    {APPLICATION_FILTERS.find((a) => a.id === selectedApplication)?.label}
                  </strong>
                </span>
              )}
              {searchQuery && (
                <span> · Query: <strong>"{searchQuery}"</strong></span>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                onSelectCategory(null);
                setSelectedApplication('All');
                setSearchQuery('');
              }}
              className="font-display text-xs font-bold uppercase tracking-[0.1em] text-signal-700 hover:underline"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6">
            {filteredProducts.map((product) => {
              const primaryImage = product.images[0];
              return (
                <article
                  key={product.id}
                  className="group crop bg-white border-2 border-concrete-300 hover:border-char-900 transition-colors flex flex-col justify-between min-w-0"
                >
                  <div className="min-w-0">
                    {/* Media Frame */}
                    <div
                      className="relative aspect-[4/3] bg-concrete-100 overflow-hidden cursor-pointer border-b-2 border-concrete-200"
                      onClick={() => onOpenProductDetail(product)}
                    >
                      <img
                        src={primaryImage}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.style.display = 'none';
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="p-2.5 sm:p-6">
                      {/* Clean Unboxed Metadata */}
                      <div className="spec text-char-600 max-sm:text-[10px]! max-sm:tracking-[0.06em]! sm:text-xs flex items-center min-w-0">
                        <span className="text-signal-700 font-medium truncate">{product.categoryName}</span>
                      </div>

                      <h3
                        onClick={() => onOpenProductDetail(product)}
                        className="mt-1 sm:mt-2 h-display text-[15px] sm:text-2xl leading-tight text-char-950 group-hover:text-signal-700 transition-colors cursor-pointer line-clamp-2"
                      >
                        {product.name}
                      </h3>

                      <p className="hidden sm:block mt-2.5 text-sm text-char-600 leading-relaxed line-clamp-2">
                        {product.description}
                      </p>

                      {/* Tabular Dimensions Ledger */}
                      <div className="mt-2.5 sm:mt-5 border-y border-concrete-200 py-2 sm:py-3 space-y-1 sm:space-y-1.5 font-mono text-[10px] sm:text-xs tabular-nums">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-3 min-w-0">
                          <span className="text-char-500 uppercase">Size</span>
                          <span className="font-medium text-char-900 truncate">{product.dimensions}</span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-3 min-w-0">
                          <span className="text-char-500 uppercase">Thickness</span>
                          <span className="font-medium text-signal-700 truncate">{product.thickness}</span>
                        </div>
                      </div>

                      {/* Key Features */}
                      <ul className="hidden sm:block mt-4 space-y-1.5">
                        {product.features.slice(0, 3).map((feat, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-char-700">
                            <Check className="size-3.5 text-signal-600 shrink-0" aria-hidden="true" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="px-2.5 pb-2.5 pt-1 sm:px-6 sm:pb-6 sm:pt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenProductDetail(product)}
                      className="btn btn-ghost text-xs py-2.5 px-3 max-sm:text-[11px]! max-sm:py-1.5! max-sm:px-2! max-sm:gap-1! max-sm:border!"
                    >
                      <span>Spec Details</span>
                      <ArrowUpRight className="size-3.5 sm:size-4 shrink-0" aria-hidden="true" />
                    </button>

                    <a
                      href={getWhatsAppUrl(product.name, product.categoryName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-dark text-xs py-2.5 px-3 max-sm:text-[11px]! max-sm:py-1.5! max-sm:px-2! max-sm:gap-1! max-sm:border!"
                    >
                      <MessageCircle className="size-3.5 sm:size-4 text-signal-400 shrink-0" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="border-2 border-char-900 bg-concrete-50 p-12 text-center max-w-lg mx-auto">
            <Search className="size-8 text-char-500 mx-auto mb-3" aria-hidden="true" />
            <h3 className="h-display text-2xl text-char-950">No matching profiles</h3>
            <p className="mt-2 text-sm text-char-600 mb-6">
              Try a broader keyword or reset your category filters to view all stocked materials.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory(null);
                setSelectedApplication('All');
                setSearchQuery('');
              }}
              className="btn btn-signal text-xs py-2.5 px-5"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Bottom Architectural Trade Banner */}
        <div className="mt-14 grid-blueprint border-2 border-char-900 p-7 sm:p-10 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="spec text-signal-400">Bulk Supply &amp; Trade Rates</p>
            <h3 className="mt-2 h-display text-3xl sm:text-4xl leading-none text-white">
              Need Custom Dimensions or Project Quantities?
            </h3>
            <p className="mt-3 text-sm sm:text-base text-concrete-300 max-w-xl">
              We prepare itemised bills of quantities for residential builds, Coorg hill resorts, architects, and contracting teams across Karnataka.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenEnquiryModal}
            className="btn btn-signal btn-lg shrink-0"
          >
            <span>Request Custom Quote</span>
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
