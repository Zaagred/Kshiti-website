import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../data/products';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 sm:py-24 bg-concrete-50">
      <div className="container-x max-w-4xl">
        {/* Section Heading */}
        <div className="mb-10">
          <p className="eyebrow">07 / Technical FAQ</p>
          <h2 className="mt-4 h-display text-4xl sm:text-5xl leading-[0.94] text-char-950">
            Common Questions on{' '}
            <span className="text-signal-700">WPC Profiles &amp; Installation.</span>
          </h2>
          <p className="mt-3 text-base text-char-600">
            Practical answers on WPC waterproofing, termite resistance, available sizes, outdoor durability, and Kudlur showroom visits.
          </p>
        </div>

        {/* Keystone Bordered Accordion */}
        <div className="border-2 border-char-900 divide-y-2 divide-char-900 bg-white">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <div key={idx} className="transition-colors">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left hover:bg-concrete-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal-500"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-4 pr-4">
                    <span className="font-mono text-xs text-signal-700 shrink-0 tabular-nums">
                      {num}
                    </span>
                    <span className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-char-950">
                      {faq.question}
                    </span>
                  </div>
                  <span
                    className={`grid size-8 place-items-center border-2 shrink-0 transition-colors ${
                      isOpen
                        ? 'border-signal-500 bg-signal-500 text-white'
                        : 'border-char-900 bg-white text-char-900'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="size-4" aria-hidden="true" />
                    ) : (
                      <Plus className="size-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 pl-12 sm:pl-14 text-sm sm:text-base text-char-600 leading-relaxed border-t border-concrete-200 bg-concrete-50/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
