import React, { useId } from 'react';

interface AbstractWaveBackgroundProps {
  className?: string;
}

/**
 * Translucent flowing botanical & sage waves tailored for the Furni forest green hero.
 */
export const AbstractWaveBackground: React.FC<AbstractWaveBackgroundProps> = ({ className = '' }) => {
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
            <stop offset="0%" stopColor="#eff2f1" stopOpacity="0.03" />
            <stop offset="55%" stopColor="#568271" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2c483d" stopOpacity="0.35" />
          </linearGradient>

          <linearGradient id={g2} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#f9bf29" stopOpacity="0.04" />
            <stop offset="60%" stopColor="#4a7364" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#284238" stopOpacity="0.32" />
          </linearGradient>

          <linearGradient id={g3} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f9bf29" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#6a9987" stopOpacity="0.20" />
          </linearGradient>

          <linearGradient id={line} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#f9bf29" stopOpacity="0.35" />
          </linearGradient>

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
              opacity="0.7"
            />
          </g>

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
              opacity="0.6"
            />
          </g>

          <g fill="none" stroke="#f9bf29" strokeOpacity="0.22">
            <circle className="wave-b" cx="620" cy="190" r="70" strokeWidth="1.5" />
            <circle className="wave-a" cx="690" cy="700" r="110" strokeWidth="1" strokeOpacity="0.16" />
          </g>
        </g>
      </svg>
    </>
  );
};