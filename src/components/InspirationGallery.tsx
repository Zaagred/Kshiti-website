import React, { useState } from 'react';
import { Maximize2, X, MessageCircle, Sparkles } from 'lucide-react';
import { INSPIRATION_GALLERY, InspirationItem } from '../data/products';
import { getWhatsAppUrl } from '../data/businessConfig';

export const InspirationGallery: React.FC = () => {
  const [selectedSpaceType, setSelectedSpaceType] = useState<string>('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState<InspirationItem | null>(null);

  const spaceCategories = ['All', 'Living', 'Bedroom', 'Commercial & Hospitality', 'Ceiling & Partition'];

  const filteredItems = selectedSpaceType === 'All'
    ? INSPIRATION_GALLERY
    : INSPIRATION_GALLERY.filter((item) => item.spaceType === selectedSpaceType);

  return (
    <section id="applications" className="py-20 bg-slate-50/80 border-t border-slate-100">
      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Realised Spaces &amp; Concepts</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
              Interior Inspiration Gallery
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
              Explore how our WPC fluted louvers, marble sheets, acoustic panels, and SPC floors come together in contemporary homes, hill resorts, and commercial spaces.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 self-start md:self-end">
            {spaceCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedSpaceType(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  selectedSpaceType === cat
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => {
            const isFeatured = idx === 0 || idx === 1;
            return (
              <div
                key={item.id}
                onClick={() => setActiveLightboxItem(item)}
                className={`group relative rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Media Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Top Space Type Tag */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-[11px] font-bold px-2.5 py-1 rounded-md shadow">
                      {item.spaceType}
                    </span>
                  </div>

                  {/* Expand icon */}
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  {/* Overlay Content */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="text-xs text-orange-300 font-semibold mb-1">
                      {item.locationNote}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold font-display leading-tight mb-2">
                      {item.title}
                    </h3>

                    {/* Featured materials preview */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.featuredMaterials.map((mat, mi) => (
                        <span
                          key={mi}
                          className="text-[11px] bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded text-white font-medium"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Details Footer */}
                <div className="p-4 bg-white flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Click to expand details</span>
                  <span className="text-orange-600 font-semibold group-hover:translate-x-1 transition-transform">
                    View Look &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveLightboxItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-hidden shadow-2xl flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setActiveLightboxItem(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left: Big Image */}
            <div className="md:w-3/5 bg-slate-900 flex items-center justify-center">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover max-h-[60vh] md:max-h-[85vh]"
              />
            </div>

            {/* Right: Details & Enquiry */}
            <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  {activeLightboxItem.spaceType} Space
                </span>
                <h3 className="text-xl font-bold text-slate-900 font-display mt-1 mb-2">
                  {activeLightboxItem.title}
                </h3>
                <div className="text-xs text-slate-400 font-medium mb-4">
                  {activeLightboxItem.locationNote}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {activeLightboxItem.description}
                </p>

                <div className="mb-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Materials Used in this Design:
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {activeLightboxItem.featuredMaterials.map((m, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-slate-100">
                <a
                  href={getWhatsAppUrl(
                    `Inspiration Style: ${activeLightboxItem.title}`,
                    activeLightboxItem.spaceType,
                    `Materials needed: ${activeLightboxItem.featuredMaterials.join(', ')}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 rounded-xl shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  Enquire About This Look
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
