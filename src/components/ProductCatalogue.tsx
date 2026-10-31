import React, { useState, useMemo } from 'react';
import { Search, X, MessageCircle, Filter, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES, ProductItem } from '../data/products';
import { getWhatsAppUrl } from '../data/businessConfig';

interface ProductCatalogueProps {
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string | null) => void;
  onOpenProductDetail: (product: ProductItem) => void;
  onOpenEnquiryModal: () => void;
  onInspectAnatomy?: (materialId: string) => void;
}

export const ProductCatalogue: React.FC<ProductCatalogueProps> = ({
  selectedCategoryId,
  onSelectCategory,
  onOpenProductDetail,
  onOpenEnquiryModal,
  onInspectAnatomy,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFamily, setSelectedFamily] = useState<string>('All');

  const materialFamilies = ['All', 'WPC', 'PVC', 'Flooring', 'Acoustic & Decorative', 'Architectural Hardware'];

  // Filtered products calculation
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // 1. Category filter
      if (selectedCategoryId && p.categoryId !== selectedCategoryId) {
        return false;
      }

      // 2. Material Family filter
      if (selectedFamily !== 'All') {
        const cat = PRODUCT_CATEGORIES.find((c) => c.id === p.categoryId);
        if (cat && cat.materialFamily !== selectedFamily) {
          return false;
        }
      }

      // 3. Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const inName = p.name.toLowerCase().includes(query);
        const inCategory = p.categoryName.toLowerCase().includes(query);
        const inDesc = p.description.toLowerCase().includes(query);
        const inFinishes = p.finishes.some((f) => f.toLowerCase().includes(query));
        const inApps = p.applications.some((a) => a.toLowerCase().includes(query));
        return inName || inCategory || inDesc || inFinishes || inApps;
      }

      return true;
    });
  }, [selectedCategoryId, selectedFamily, searchQuery]);

  const activeCategoryObject = useMemo(() => {
    return PRODUCT_CATEGORIES.find((c) => c.id === selectedCategoryId);
  }, [selectedCategoryId]);

  return (
    <section id="catalogue" className="py-20 bg-white">
      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 mb-2">
            <span>Dynamic Materials Catalogue</span>
            <span aria-hidden="true">·</span>
            <span>Direct Enquiries Only</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
            Browse Our Interior &amp; Architectural Materials
          </h2>
          <p className="mt-3 text-slate-600 text-base leading-relaxed">
            Select items to view detailed dimensions, finishes, and technical specifications. Instant WhatsApp enquiry available on every material.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-slate-50 p-4 sm:p-6 rounded-2xl border border-slate-200 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by material, finish, or room (e.g. fluted, oak, 18mm)..."
                className="w-full pl-10 pr-10 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-slate-900 placeholder:text-slate-400 shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Material Family Quick Segment */}
            <div className="md:col-span-7 flex flex-wrap items-center gap-1.5 sm:justify-end">
              <span className="text-xs font-semibold text-slate-400 mr-2 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-orange-500" />
                Family:
              </span>
              {materialFamilies.map((fam) => (
                <button
                  key={fam}
                  onClick={() => setSelectedFamily(fam)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    selectedFamily === fam
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
                  }`}
                >
                  {fam}
                </button>
              ))}
            </div>

          </div>

          {/* Category Filter Pills */}
          <div className="mt-4 pt-4 border-t border-slate-200/60">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              <button
                onClick={() => onSelectCategory(null)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg shrink-0 transition-colors ${
                  selectedCategoryId === null
                    ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                }`}
              >
                All Categories ({PRODUCTS.length})
              </button>

              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id === selectedCategoryId ? null : cat.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg shrink-0 transition-colors whitespace-nowrap ${
                    selectedCategoryId === cat.id
                      ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active Filter Notification */}
        {(selectedCategoryId || selectedFamily !== 'All' || searchQuery) && (
          <div className="flex items-center justify-between bg-orange-50/60 border border-orange-200/70 rounded-xl px-4 py-2.5 mb-8 text-xs text-slate-700">
            <div>
              Showing <span className="font-bold text-orange-700">{filteredProducts.length}</span> matching materials
              {activeCategoryObject && (
                <span> in <span className="font-semibold text-slate-900">"{activeCategoryObject.name}"</span></span>
              )}
              {searchQuery && (
                <span> matching <span className="font-semibold text-slate-900">"{searchQuery}"</span></span>
              )}
            </div>
            <button
              onClick={() => {
                onSelectCategory(null);
                setSelectedFamily('All');
                setSearchQuery('');
              }}
              className="text-orange-700 font-semibold hover:underline ml-4 whitespace-nowrap"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 xl:gap-8">
            {filteredProducts.map((product) => {
              const primaryImage = product.images[0];
              return (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-orange-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Image Container with Zero-Broken-Image Fallback */}
                    <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer"
                         onClick={() => onOpenProductDetail(product)}>
                      <img
                        src={primaryImage}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.style.display = 'none';
                          if (target.parentElement) {
                            target.parentElement.classList.add('bg-gradient-to-br', 'from-amber-100', 'to-orange-100', 'flex', 'items-center', 'justify-center');
                          }
                        }}
                      />

                      {/* Top Bar on Image */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                        <span className="bg-white/95 backdrop-blur-sm text-slate-800 text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-sm border border-slate-200/50">
                          {product.categoryName}
                        </span>

                        <span className="bg-slate-900/80 backdrop-blur-sm text-white text-[11px] font-medium px-2 py-0.5 rounded shadow-sm">
                          {product.priceNote}
                        </span>
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-5">
                      <h3
                        onClick={() => onOpenProductDetail(product)}
                        className="text-lg font-bold text-slate-900 group-hover:text-orange-600 transition-colors cursor-pointer mb-2 line-clamp-2"
                      >
                        {product.name}
                      </h3>

                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-4">
                        {product.description}
                      </p>

                      {/* Key Dimension & Thickness Callout */}
                      <div className="bg-slate-50 rounded-lg p-2.5 text-xs text-slate-600 space-y-1 mb-4 border border-slate-100">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Dimensions:</span>
                          <span className="font-medium text-slate-700 truncate max-w-[200px]">{product.dimensions}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Thickness:</span>
                          <span className="font-semibold text-orange-600">{product.thickness}</span>
                        </div>
                      </div>

                      {/* Key Features Icons */}
                      <div className="flex flex-wrap gap-2 mb-2">
                        {product.features.slice(0, 3).map((feat, i) => (
                          <div key={i} className="flex items-center gap-1 text-[11px] text-slate-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions Area */}
                  <div className="p-5 pt-0 border-t border-slate-100 mt-2">
                    <div className="grid grid-cols-2 gap-2 pt-4">
                      <button
                        onClick={() => onOpenProductDetail(product)}
                        className="w-full flex items-center justify-center gap-1 py-2.5 px-3 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                      >
                        Details
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={getWhatsAppUrl(product.name, product.categoryName)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-white bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 rounded-lg shadow-sm transition-all"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty Search State */
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center max-w-lg mx-auto">
            <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800 mb-1">
              No products found
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              We couldn't find any material matching your search criteria. Try a different keyword or reset filters.
            </p>
            <button
              onClick={() => {
                onSelectCategory(null);
                setSelectedFamily('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-semibold text-orange-600 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Bottom Catalogue Banner */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-xl font-bold font-display">Need Custom Dimensions, Full Catalogs or Trade Rates?</h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              We cater to bulk interior projects, resort developers, carpenters, and homeowners in Kudlur, Kushalnagar, Kodagu, and across Karnataka.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onInspectAnatomy && (
              <button
                type="button"
                onClick={() => onInspectAnatomy('wpc-fluted')}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-orange-300 bg-orange-950/60 hover:bg-orange-900/70 border border-orange-500/50 rounded-full transition-colors"
              >
                <Layers className="w-3.5 h-3.5 text-orange-400" />
                <span>Exploded 3D Anatomy</span>
              </button>
            )}
            <button
              onClick={onOpenEnquiryModal}
              className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-900 bg-white hover:bg-orange-50 rounded-full transition-colors"
            >
              Request Custom Quotation
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
