import React, { useEffect } from 'react';
import { X, MessageCircle, PhoneCall, Check, Droplets, ShieldCheck, Layers, Sparkles } from 'lucide-react';
import { ProductItem } from '../data/products';
import { getWhatsAppUrl, getTelUrl } from '../data/businessConfig';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onOpenEnquiryModal: (productName?: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOpenEnquiryModal,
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-char-950/85 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="crop relative bg-white border-2 border-char-900 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-concrete-50 border-b-2 border-char-900">
          <div>
            <p className="spec text-signal-700">{product.categoryName}</p>
            <div className="font-mono text-xs text-char-500 mt-0.5">
              Kshiti Enterprises Material Spec Sheet
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center border-2 border-char-900 bg-white text-char-900 hover:bg-char-900 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left: Media & Performance */}
            <div className="md:col-span-5 space-y-5">
              <div className="relative aspect-[4/3] overflow-hidden bg-concrete-100 border-2 border-char-900">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="border-2 border-char-900 bg-concrete-50 p-4 space-y-3">
                <div className="spec text-signal-700">Climate Performance</div>
                <div className="grid grid-cols-2 gap-2.5 text-xs text-char-800">
                  <div className="flex items-center gap-1.5">
                    <Droplets className="size-3.5 text-signal-600 shrink-0" aria-hidden="true" />
                    <span>100% Waterproof</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="size-3.5 text-signal-600 shrink-0" aria-hidden="true" />
                    <span>Termite Immune</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Layers className="size-3.5 text-signal-600 shrink-0" aria-hidden="true" />
                    <span>Zero Warping</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="size-3.5 text-signal-600 shrink-0" aria-hidden="true" />
                    <span>Washable Surface</span>
                  </div>
                </div>
              </div>

              <div className="text-xs text-char-600 bg-concrete-50 p-3.5 border border-concrete-300 leading-relaxed">
                <strong className="text-char-950">Showroom Inspection:</strong> Physical cross-sections and finish swatches available at Kudlur, Kushalnagar.
              </div>
            </div>

            {/* Right: Specifications & Actions */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <p className="spec text-char-500">{product.priceNote}</p>
                <h2 id="product-modal-title" className="mt-1 h-display text-3xl sm:text-4xl text-char-950 leading-none">
                  {product.name}
                </h2>
                <p className="mt-3 text-sm text-char-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Dimensions & Thickness */}
              <div className="grid grid-cols-2 gap-3 bg-concrete-50 p-4 border-2 border-concrete-300 font-mono text-xs tabular-nums">
                <div>
                  <div className="text-char-500 uppercase">Standard Dimensions</div>
                  <div className="font-medium text-char-950 mt-1">{product.dimensions}</div>
                </div>
                <div>
                  <div className="text-char-500 uppercase">Profile Thickness</div>
                  <div className="font-medium text-signal-700 mt-1">{product.thickness}</div>
                </div>
              </div>

              {/* Technical Specifications Table */}
              <div>
                <h3 className="spec text-char-500 mb-2">Technical Specifications</h3>
                <div className="border-2 border-char-900 divide-y divide-concrete-200 text-xs font-mono">
                  {Object.entries(product.specifications).map(([key, val], idx) => (
                    <div
                      key={key}
                      className={`flex justify-between gap-4 py-2.5 px-3 ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-concrete-50'
                      }`}
                    >
                      <span className="text-char-600">{key}</span>
                      <span className="text-char-950 font-medium text-right max-w-[240px]">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Finishes */}
              <div>
                <h3 className="spec text-char-500 mb-2">Available Finishes</h3>
                <p className="text-sm text-char-800 leading-relaxed">
                  {product.finishes.join(' · ')}
                </p>
              </div>

              {/* Recommended Applications */}
              <div>
                <h3 className="spec text-char-500 mb-2">Recommended Applications</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-char-700">
                  {product.applications.map((app, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="size-3.5 text-signal-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Conversion Buttons */}
              <div className="pt-5 border-t-2 border-concrete-200 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-signal flex-1 justify-center text-sm"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenEnquiryModal(product.name);
                  }}
                  className="btn btn-dark text-xs px-4"
                >
                  Form Enquiry
                </button>

                <a
                  href={getTelUrl()}
                  className="btn btn-ghost text-xs px-4"
                  title="Call showroom directly"
                >
                  <PhoneCall className="size-4" aria-hidden="true" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
