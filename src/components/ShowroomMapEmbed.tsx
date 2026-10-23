import React, { useState } from 'react';
import { MapPin, Navigation, ExternalLink, Check, Copy, Car, ShieldCheck } from 'lucide-react';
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
    <div className={`bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm ${className}`}>
      {/* Header bar */}
      <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-slate-50 to-orange-50/40">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-orange-600 text-white shadow-sm">
              <MapPin className="w-4 h-4" />
            </span>
            <h4 className="font-bold text-slate-900 text-sm sm:text-base font-display">
              Showroom Location Map
            </h4>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              Verified Location
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-1 pl-9">
            Opp. Unique Academy School, Kudlur, Kushalnagar
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 pl-9 sm:pl-0">
          <a
            href={BUSINESS_CONFIG.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Get Directions</span>
          </a>
          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors"
            title="Copy exact address"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Embedded Map iFrame */}
      <div className={`relative w-full ${heightClass} bg-slate-100`}>
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100 text-slate-400 z-10 animate-pulse">
            <MapPin className="w-8 h-8 text-orange-400 animate-bounce mb-2" />
            <span className="text-xs font-medium">Loading Google Maps...</span>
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

      {/* Footer details / trust cues */}
      <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
        <div className="flex items-center gap-1.5">
          <Car className="w-3.5 h-3.5 text-slate-500" />
          <span>Easy vehicle parking &amp; material loading at Kudlur showroom</span>
        </div>
        <a
          href={BUSINESS_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-orange-600 hover:text-orange-700 font-semibold inline-flex items-center gap-1"
        >
          <span>Open Full Map</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};
