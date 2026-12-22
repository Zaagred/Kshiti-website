import React, { useState } from 'react';
import { MapPin, Navigation, ExternalLink, Check, Copy, Car } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';

interface ShowroomMapEmbedProps {
  className?: string;
  heightClass?: string;
}

export const ShowroomMapEmbed: React.FC<ShowroomMapEmbedProps> = ({
  className = '',
  heightClass = 'h-64 sm:h-72',
}) => {
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(BUSINESS_CONFIG.fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`bg-white border-2 border-char-900 overflow-hidden ${className}`}>
      {/* Header bar */}
      <div className="p-4 sm:p-5 border-b-2 border-char-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-concrete-50">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center bg-char-900 text-signal-500 shrink-0">
              <MapPin className="size-4" aria-hidden="true" />
            </span>
            <h4 className="h-display text-xl text-char-950 leading-none">
              Showroom Location Map
            </h4>
          </div>
          <p className="spec text-char-600 mt-1.5">
            Opp. Unique Academy School · Kudlur, Kushalnagar
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <a
            href={BUSINESS_CONFIG.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-signal text-xs py-2 px-3"
          >
            <Navigation className="size-3.5" aria-hidden="true" />
            <span>Directions</span>
          </a>
          <button
            type="button"
            onClick={handleCopyAddress}
            className="btn btn-ghost text-xs py-2 px-3"
            title="Copy exact address"
          >
            {copied ? <Check className="size-3.5 text-signal-600" /> : <Copy className="size-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Embedded Map iFrame */}
      <div className={`relative w-full ${heightClass} bg-concrete-100`}>
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-concrete-100 text-char-600 z-10">
            <MapPin className="size-7 text-signal-500 mb-2" aria-hidden="true" />
            <span className="spec">Loading showroom map...</span>
          </div>
        )}
        <iframe
          title="Google Maps - Kshiti Enterprises, Kudlur, Kushalnagar"
          src={BUSINESS_CONFIG.googleMapsEmbedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen={false}
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setIsLoading(false)}
        />
      </div>

      {/* Footer details */}
      <div className="px-4 py-3 bg-concrete-50 border-t-2 border-concrete-200 flex flex-wrap items-center justify-between gap-2 text-xs text-char-600">
        <div className="flex items-center gap-1.5">
          <Car className="size-3.5 text-char-500" aria-hidden="true" />
          <span>On-site vehicle parking &amp; material loading</span>
        </div>
        <a
          href={BUSINESS_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-display font-semibold uppercase tracking-[0.08em] text-signal-700 hover:underline inline-flex items-center gap-1"
        >
          <span>Open Full Map</span>
          <ExternalLink className="size-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
