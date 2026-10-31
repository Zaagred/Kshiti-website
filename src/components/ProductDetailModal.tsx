import React, { useEffect } from 'react';
import { X, MessageCircle, PhoneCall, Check, ShieldCheck, Sparkles, Droplets, Layers } from 'lucide-react';
import { ProductItem } from '../data/products';
import { getWhatsAppUrl, getTelUrl, BUSINESS_CONFIG } from '../data/businessConfig';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onOpenEnquiryModal: (productName?: string) => void;
  onInspectAnatomy?: (materialId: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOpenEnquiryModal,
  onInspectAnatomy,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsappHref = getWhatsAppUrl(product.name, product.categoryName);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-md border-b border-slate-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              {product.categoryName}
            </span>
            <div className="text-xs text-slate-400">
              Kshiti Enterprises Catalogue
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left: Product Media */}
            <div className="md:col-span-5 space-y-4">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded text-[11px] font-bold text-slate-800 shadow-sm">
                  {product.priceNote}
                </div>
              </div>

              {/* Climate Proofing Badges */}
              <div className="bg-orange-50/70 rounded-xl p-3.5 border border-orange-100 space-y-2">
                <div className="text-[11px] font-bold text-orange-800 uppercase tracking-wide">
                  Climate Performance
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-700">
                  <div className="flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-blue-600" />
                    <span>100% Waterproof</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
                    <span>Termite Immune</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Zero Warping</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Washable</span>
                  </div>
                </div>
              </div>

              {/* Showroom Visit note */}
              <div className="text-[11px] text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <strong>Showroom Inspection:</strong> Physical swatches and edge samples available at our Kudlur, Kushalnagar showroom.
              </div>
            </div>

            {/* Right: Specifications & Enquiries */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <h2 id="product-modal-title" className="text-2xl font-extrabold text-slate-900 font-display">
                  {product.name}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Dimensions & Thickness */}
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div>
                  <div className="text-[11px] text-slate-400 font-medium">Standard Dimensions</div>
                  <div className="text-xs font-semibold text-slate-800 mt-0.5">{product.dimensions}</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400 font-medium">Profile Thickness</div>
                  <div className="text-xs font-semibold text-orange-600 mt-0.5">{product.thickness}</div>
                </div>
              </div>

              {/* Technical Specifications Table */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Technical Specifications
                </h3>
                <div className="border border-slate-200 rounded-lg overflow-hidden text-xs">
                  {Object.entries(product.specifications).map(([key, val], idx) => (
                    <div
                      key={key}
                      className={`flex justify-between py-2 px-3 ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'
                      }`}
                    >
                      <span className="text-slate-500 font-medium">{key}</span>
                      <span className="text-slate-800 font-semibold text-right max-w-[240px]">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Available Colours / Finishes */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Available Finishes &amp; Textures
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.finishes.map((f, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-md border border-slate-200"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ideal Applications */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Recommended Applications
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                  {product.applications.map((app, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Inspect Exploded 3D Anatomy Callout */}
              {onInspectAnatomy && (
                <div className="p-3.5 rounded-xl bg-gradient-to-r from-orange-50 via-rose-50 to-amber-50 border border-orange-200 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-orange-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        Deconstructed Material Architecture
                      </div>
                      <div className="text-[11px] text-slate-500">
                        View 3D exploded motion graphics, layer chemistry &amp; installation guide
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const text = (product.name + ' ' + product.categoryId + ' ' + product.categoryName).toLowerCase();
                      let targetId = 'wpc-fluted';
                      if (text.includes('spc') || text.includes('flooring') || text.includes('plank')) targetId = 'spc-flooring';
                      else if (text.includes('marble') || text.includes('pvc sheet') || text.includes('uv')) targetId = 'pvc-marble';
                      else if (text.includes('door') || text.includes('chaukat') || text.includes('frame')) targetId = 'wpc-doors';
                      else if (text.includes('board') || text.includes('sheet') || text.includes('carcass')) targetId = 'wpc-boards';
                      
                      onClose();
                      onInspectAnatomy(targetId);
                    }}
                    className="shrink-0 px-3 py-1.5 text-xs font-semibold text-orange-700 bg-white border border-orange-300 rounded-lg shadow-2xs hover:bg-orange-50 transition-colors"
                  >
                    Open 3D Lab &rarr;
                  </button>
                </div>
              )}

              {/* Conversion Buttons */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 rounded-xl shadow-md transition-all active:scale-[0.98]"
                >
                  <MessageCircle className="w-4 h-4" />
                  Enquire on WhatsApp
                </a>

                <button
                  onClick={() => {
                    onClose();
                    onOpenEnquiryModal(product.name);
                  }}
                  className="flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                >
                  Submit Form Enquiry
                </button>

                <a
                  href={getTelUrl()}
                  className="flex items-center justify-center gap-1.5 py-3 px-4 text-xs font-semibold text-slate-700 border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors"
                  title="Call showroom directly"
                >
                  <PhoneCall className="w-4 h-4 text-orange-600" />
                  Call Us
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
