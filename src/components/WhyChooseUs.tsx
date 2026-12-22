import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      num: '01',
      tag: 'Monsoon Grade',
      title: 'Coorg Climate Resilience',
      description:
        'Kodagu rainfall and prolonged mist demand zero-absorption surfaces. Our WPC and PVC panels eliminate swelling, peeling, and fungal decay.',
      bullets: ['100% waterproof core', 'Zero delamination', 'Humidity stabilized'],
    },
    {
      num: '02',
      tag: 'Lifetime Shield',
      title: 'Termite & Borer Immunity',
      description:
        'Wood-plastic composite and virgin PVC formulations are non-biodegradable for insects, protecting kitchens, wardrobes, and door chaukats.',
      bullets: ['Zero timber rot', 'Anti-borer matrix', '20+ year structural life'],
    },
    {
      num: '03',
      tag: '14 Disciplines',
      title: 'Synchronised Finishes',
      description:
        'Source structural boards, solid door frames, fluted wall louvers, UV marble sheets, and click-lock SPC floors from one coordinated showroom.',
      bullets: ['Matched colour tones', 'Calibrated thicknesses', 'Edge trims in stock'],
    },
    {
      num: '04',
      tag: 'Site Support',
      title: 'Showroom & BOQ Assistance',
      description:
        'Inspect physical cross-sections in Kudlur, Kushalnagar and receive itemised square-footage estimates for estates, resorts, and commercial sites.',
      bullets: ['Physical swatch kits', 'Itemised BOQ quotes', 'Kodagu & Hassan dispatch'],
    },
  ];

  return (
    <section className="grid-blueprint py-20 sm:py-24 text-white" aria-labelledby="why-kshiti-title">
      <div className="container-x">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="eyebrow eyebrow-light">04 / Built for Karnataka</p>
          <h2 id="why-kshiti-title" className="mt-4 h-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] text-white">
            Engineered against damp,{' '}
            <span className="text-signal-500">termites &amp; warp.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-concrete-300 leading-relaxed">
            Conventional plywood and untreated timber break down under Western Ghats monsoons. Every composite profile in our showroom is specified for long-term dimensional stability.
          </p>
        </div>

        {/* Keystone Horizontal Numbered Architectural Steps */}
        <ol className="relative mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          <li
            aria-hidden="true"
            className="pointer-events-none absolute top-[1.75rem] right-0 left-0 hidden h-px bg-white/25 lg:block"
          />

          {pillars.map((p, idx) => (
            <li key={p.num} className="relative flex flex-col lg:pr-8">
              <div className="flex items-center gap-4">
                <span
                  className={`relative z-10 grid size-14 place-items-center border-2 font-mono text-lg font-medium tabular-nums ${
                    idx === 0
                      ? 'border-signal-500 bg-signal-500 text-white'
                      : 'border-white/70 bg-char-950 text-white'
                  }`}
                >
                  {p.num}
                </span>
                <span className="relative z-10 bg-char-950 px-2 spec text-signal-400">
                  {p.tag}
                </span>
              </div>

              <h3 className="mt-6 h-display text-3xl leading-none text-white">
                {p.title}
              </h3>

              <p className="mt-3 flex-1 text-sm text-concrete-300 leading-relaxed">
                {p.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-white/15 pt-4">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm text-concrete-200">
                    <Check className="size-4 text-signal-500 shrink-0" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        {/* Bottom Architectural Strip */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-6">
          <p className="spec text-concrete-300">
            Have architectural drawings or site measurements? Share your sq.ft breakdown for an itemised quote.
          </p>
          <a href="#contact" className="btn btn-signal">
            <span>Request BOQ Estimate</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
