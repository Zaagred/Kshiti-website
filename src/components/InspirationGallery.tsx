import React, { useState } from 'react';
import { Maximize2, X, MessageCircle, ArrowRight } from 'lucide-react';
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
    <section id="applications" className="grid-paper py-20 sm:py-24 border-b-2 border-char-900">
      <div className="container-x">
        {/* Section Heading */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="eyebrow">03 / Realised Spaces</p>
            <h2 className="mt-4 h-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] text-char-950">
              Installed Across{' '}
              <span className="text-signal-700">Coorg &amp; Karnataka.</span>
            </h2>
            <p className="mt-4 text-base text-char-600 leading-relaxed">
              See how fluted WPC louvers, UV marble sheets, acoustic slats, and SPC flooring perform in contemporary homes, hill resorts, and commercial interiors.
            </p>
          </div>

          {/* Sharp Architectural Filter Chips */}
          <div className="flex flex-wrap gap-1.5">
            {spaceCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedSpaceType(cat)}
                data-active={selectedSpaceType === cat ? 'true' : 'false'}
                className="chip text-xs py-2 px-3"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Keystone Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const isFeatured = idx === 0 && filteredItems.length > 2;
            return (
              <article
                key={item.id}
                onClick={() => setActiveLightboxItem(item)}
                className={`group crop bg-white border-2 border-char-900 overflow-hidden cursor-pointer flex flex-col justify-between transition-colors ${
                  isFeatured ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className={`relative overflow-hidden bg-char-900 border-b-2 border-char-900 ${isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-char-950/85 via-char-950/20 to-transparent" />

                    <div className="absolute top-3 right-3 size-9 bg-char-950/85 border border-white/30 text-white grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="size-4" aria-hidden="true" />
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="spec text-signal-400">
                        {item.spaceType} · {item.locationNote}
                      </p>
                      <h3 className="mt-1 h-display text-2xl sm:text-3xl leading-tight text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-sm text-char-600 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                    <p className="mt-4 spec text-char-600">
                      {item.featuredMaterials.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-concrete-200 flex items-center justify-between">
                  <span className="spec text-char-500">Material Breakdown</span>
                  <span className="inline-flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-[0.1em] text-char-950 group-hover:text-signal-700 transition-colors">
                    <span>Inspect Look</span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Keystone Architectural Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-char-950/85 backdrop-blur-sm"
          onClick={() => setActiveLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
        >
          <div
            className="crop relative bg-concrete-50 border-2 border-char-900 max-w-4xl w-full max-h-[92vh] overflow-hidden flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveLightboxItem(null)}
              className="absolute top-3 right-3 z-10 grid size-10 place-items-center bg-char-950 text-white border border-white/25 hover:bg-signal-500 hover:text-white transition-colors"
              aria-label="Close lightbox"
            >
              <X className="size-5" />
            </button>

            <div className="md:w-3/5 bg-char-900 border-b-2 md:border-b-0 md:border-r-2 border-char-900 flex items-center justify-center">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover max-h-[55vh] md:max-h-[85vh]"
              />
            </div>

            <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-white">
              <div>
                <p className="spec text-signal-700">
                  {activeLightboxItem.spaceType} · {activeLightboxItem.locationNote}
                </p>
                <h3 className="mt-2 h-display text-3xl text-char-950 leading-none">
                  {activeLightboxItem.title}
                </h3>

                <p className="mt-4 text-sm text-char-600 leading-relaxed">
                  {activeLightboxItem.description}
                </p>

                <div className="mt-6 pt-5 border-t border-concrete-200">
                  <div className="spec text-char-500 mb-3">
                    Specified Materials
                  </div>
                  <ul className="space-y-2 text-sm text-char-800">
                    {activeLightboxItem.featuredMaterials.map((m, i) => (
                      <li key={i} className="flex items-center gap-2.5">
                        <span className="size-2 bg-signal-500 shrink-0" aria-hidden="true" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-concrete-200">
                <a
                  href={getWhatsAppUrl(
                    `Inspiration Style: ${activeLightboxItem.title}`,
                    activeLightboxItem.spaceType,
                    `Materials needed: ${activeLightboxItem.featuredMaterials.join(', ')}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-signal w-full justify-center text-sm"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  <span>Enquire About This Look</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
