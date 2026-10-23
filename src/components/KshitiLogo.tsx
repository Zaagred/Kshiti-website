import React, { useState } from 'react';
import { LOGO_CONFIG } from '../data/logoConfig';

export interface KshitiLogoProps {
  className?: string;
  imageClassName?: string;
  variant?: 'horizontal' | 'stacked';
  size?: 'sm' | 'md' | 'lg';
  /**
   * Optional manual image source override (e.g. '/my-logo.png' or '/logo.svg')
   */
  imageSrc?: string;
  /**
   * Optional manual title override
   */
  brandTitle?: string;
  /**
   * Optional manual tagline override
   */
  tagline?: string;
  /**
   * Custom height in pixels (optional; overrides responsive classes if provided)
   */
  heightPx?: number;
}

/**
 * Kshiti Brand Logo Component
 * 
 * TO MANUALLY CHANGE THE LOGO:
 * 1. Quick Image Method:
 *    Edit `src/data/logoConfig.ts` and set `imageSrc: '/your-logo-file.png'`
 * 2. Direct Vector Method:
 *    You can edit the SVG below or customize the text fields in `src/data/logoConfig.ts`.
 */
export const KshitiLogo: React.FC<KshitiLogoProps> = ({
  className = '',
  imageClassName = '',
  variant = 'horizontal',
  size = 'lg',
  imageSrc = LOGO_CONFIG.imageSrc,
  brandTitle = LOGO_CONFIG.brandTitle,
  tagline = LOGO_CONFIG.tagline,
  heightPx,
}) => {
  const [imgError, setImgError] = useState(false);
  const brandRed = LOGO_CONFIG.primaryColor || '#FF3B47';

  // If a valid imageSrc is configured and hasn't errored, render the image logo
  if (imageSrc && !imgError) {
    const defaultImgSizeClass =
      imageClassName ||
      (size === 'sm'
        ? 'h-12 w-auto'
        : size === 'md'
        ? 'h-16 sm:h-20 w-auto'
        : 'h-24 sm:h-28 md:h-32 lg:h-36 xl:h-40 w-auto');

    return (
      <div className={`flex items-center ${className}`}>
        <img
          src={imageSrc}
          alt={`${brandTitle} - ${tagline}`}
          style={heightPx ? { height: `${heightPx}px`, width: 'auto' } : undefined}
          className={`object-contain max-w-full drop-shadow-sm transition-transform duration-200 group-hover:scale-[1.02] ${defaultImgSizeClass}`}
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  // Built-in Architectural Skyline & House SVG Emblem
  const emblemSvg = (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={
        variant === 'stacked'
          ? 'w-24 h-20 sm:w-28 sm:h-24'
          : size === 'sm'
          ? 'w-10 h-8'
          : size === 'lg'
          ? 'w-20 h-16 sm:w-28 sm:h-22'
          : 'w-14 h-11'
      }
      aria-hidden="true"
    >
      {/* 4 Architectural Skyline Towers */}
      {/* Tower 1 (Leftmost, angled top up-right) */}
      <path d="M 72,75 L 85,60 L 85,108 L 72,118 Z" fill={brandRed} />
      
      {/* Tower 2 (Center-left, taller, angled top up-right) */}
      <path d="M 88,48 L 98,34 L 98,98 L 88,106 Z" fill={brandRed} />

      {/* Tower 3 (Tallest Pinnacle, angled top down-right) */}
      <path d="M 101,10 L 114,24 L 114,98 L 101,98 Z" fill={brandRed} />

      {/* Tower 4 (Rightmost, angled top down-right) */}
      <path d="M 117,45 L 128,58 L 128,118 L 117,108 Z" fill={brandRed} />

      {/* House Gable Roof with Horizontal Wings */}
      <path
        d="M 35,119 L 62,119 L 100,82 L 138,119 L 165,119 C 162,118 155,117 146,116 L 100,72 L 54,116 C 45,117 38,118 35,119 Z"
        fill={brandRed}
      />
      <path
        d="M 48,120 L 100,75 L 152,120 L 140,120 L 100,84 L 60,120 Z"
        fill={brandRed}
      />

      {/* 4-Pane Architectural Window */}
      <rect x="94" y="99" width="4.8" height="4.8" fill={brandRed} rx="0.5" />
      <rect x="101.2" y="99" width="4.8" height="4.8" fill={brandRed} rx="0.5" />
      <rect x="94" y="106.2" width="4.8" height="4.8" fill={brandRed} rx="0.5" />
      <rect x="101.2" y="106.2" width="4.8" height="4.8" fill={brandRed} rx="0.5" />
    </svg>
  );

  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        {emblemSvg}
        <div className="mt-1">
          <div className="flex items-center justify-center font-display font-extrabold tracking-[0.14em] text-lg sm:text-xl text-[#FF3B47] uppercase leading-none">
            <span>{brandTitle}</span>
            {LOGO_CONFIG.trademarkSymbol && (
              <span className="text-[9px] -top-1 relative ml-0.5 font-normal">{LOGO_CONFIG.trademarkSymbol}</span>
            )}
          </div>
          <div className="text-[10px] sm:text-[11px] font-bold text-[#FF3B47] tracking-wider mt-1 whitespace-nowrap">
            {tagline}
          </div>
        </div>
      </div>
    );
  }

  // Horizontal variant (Default for Navbar)
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="shrink-0 flex items-center justify-center">
        {emblemSvg}
      </div>
      <div className="flex flex-col justify-center">
        <div
          className={`flex items-baseline font-display font-extrabold uppercase leading-tight text-[#FF3B47] ${
            size === 'lg'
              ? 'tracking-[0.14em] text-xl sm:text-2xl'
              : 'tracking-[0.12em] text-lg sm:text-xl'
          }`}
        >
          <span>{brandTitle}</span>
          {LOGO_CONFIG.trademarkSymbol && (
            <span className="text-[9px] font-normal ml-0.5 opacity-90">{LOGO_CONFIG.trademarkSymbol}</span>
          )}
        </div>
        <div
          className={`font-bold text-[#FF3B47] mt-0.5 whitespace-nowrap ${
            size === 'lg'
              ? 'text-[11px] sm:text-xs tracking-wider'
              : 'text-[9px] sm:text-[10px] tracking-wide'
          }`}
        >
          {tagline}
        </div>
      </div>
    </div>
  );
};
