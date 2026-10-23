import React, { useId } from 'react';

interface AbstractWaveBackgroundProps {
  className?: string;
}

/**
 * Translucent flowing waves.
 * Every layer is low-opacity, so whatever sits behind (orbs, page colour)
 * blends through instead of being covered by a solid orange block.
 * The left edge fades out via a mask so the waves dissolve into the page.
 */
export const AbstractWaveBackground: React.FC<AbstractWaveBackgroundProps> = ({ className = '' }) => {
  // useId can contain ":" which is unsafe inside url(#...) references.
  const uid = useId().replace(/:/g, '');
  const g1 = `${uid}-g1`;
  const g2 = `${uid}-g2`;
  const g3 = `${uid}-g3`;
  const line = `${uid}-line`;
  const fade = `${uid}-fade`;
  const mask = `${uid}-mask`;

  return (
    <>
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          @keyframes wave-drift-a { 0%,100% { transform: translate3d(0,0,0); } 50% { transform: translate3d(-24px,14px,0); } }
          @keyframes wave-drift-b { 0%,100% { transform: translate3d(0,0,0); } 50% { transform: translate3d(30px,-18px,0); } }
          @keyframes wave-drift-c { 0%,100% { transform: translate3d(0,0,0); } 50% { transform: translate3d(-18px,-22px,0); } }
          .wave-a { animation: wave-drift-a 18s ease-in-out infinite; }
          .wave-b { animation: wave-drift-b 24s ease-in-out infinite; }
          .wave-c { animation: wave-drift-c 30s ease-in-out infinite; }
        }
      `}</style>

      <svg
        className={className}
        viewBox="0 0 800 900"
        preserveAspectRatio="xMaxYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={g1} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.05" />
            <stop offset="55%" stopColor="#fb923c" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.38" />
          </linearGradient>

          <linearGradient id={g2} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.04" />
            <stop offset="60%" stopColor="#f97316" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#e11d48" stopOpacity="0.30" />
          </linearGradient>

          <linearGradient id={g3} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fda4af" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#fb7185" stopOpacity="0.25" />
          </linearGradient>

          {/* Bright rim highlight on wave edges */}
          <linearGradient id={line} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#fed7aa" stopOpacity="0.4" />
          </linearGradient>

          {/* Fades the whole artwork out toward the left */}
          <linearGradient id={fade} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fff" stopOpacity="0" />
            <stop offset="35%" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <mask id={mask}>
            <rect width="800" height="900" fill={`url(#${fade})`} />
          </mask>
        </defs>

        <g mask={`url(#${mask})`}>
          {/* Back wave: widest, softest */}
          <g className="wave-a">
            <path
              d="M330 0 C 250 140, 440 260, 360 420 C 280 580, 120 640, 200 780 C 250 870, 330 900, 330 900 L 800 900 L 800 0 Z"
              fill={`url(#${g1})`}
            />
            <path
              d="M330 0 C 250 140, 440 260, 360 420 C 280 580, 120 640, 200 780 C 250 870, 330 900, 330 900"
              fill="none"
              stroke={`url(#${line})`}
              strokeWidth="1.5"
            />
          </g>

          {/* Middle wave */}
          <g className="wave-b">
            <path
              d="M470 0 C 400 160, 580 280, 520 440 C 460 600, 330 660, 400 820 C 430 880, 470 900, 470 900 L 800 900 L 800 0 Z"
              fill={`url(#${g2})`}
            />
            <path
              d="M470 0 C 400 160, 580 280, 520 440 C 460 600, 330 660, 400 820 C 430 880, 470 900, 470 900"
              fill="none"
              stroke={`url(#${line})`}
              strokeWidth="1.25"
              opacity="0.8"
            />
          </g>

          {/* Front wave: narrowest, a touch stronger */}
          <g className="wave-c">
            <path
              d="M610 0 C 560 180, 700 300, 650 470 C 600 640, 540 700, 590 840 C 605 880, 620 900, 620 900 L 800 900 L 800 0 Z"
              fill={`url(#${g3})`}
            />
            <path
              d="M610 0 C 560 180, 700 300, 650 470 C 600 640, 540 700, 590 840 C 605 880, 620 900, 620 900"
              fill="none"
              stroke={`url(#${line})`}
              strokeWidth="1"
              opacity="0.7"
            />
          </g>

          {/* Floating glass rings */}
          <g fill="none" stroke="#ffffff" strokeOpacity="0.5">
            <circle className="wave-b" cx="620" cy="190" r="70" strokeWidth="1.5" />
            <circle className="wave-a" cx="690" cy="700" r="110" strokeWidth="1" strokeOpacity="0.35" />
          </g>
        </g>
      </svg>
    </>
  );
};