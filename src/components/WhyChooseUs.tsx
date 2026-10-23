import React from 'react';
import { ShieldCheck, CloudRain, Sparkles, Building2, Users } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: CloudRain,
      title: 'Climate Resilience for Coorg Weather',
      description: 'The heavy rainfall and moisture of Kodagu demand materials that never absorb water. Our 100% waterproof WPC and PVC panels eliminate swelling, rotting, and fungus that ruin traditional plywood.',
    },
    {
      icon: ShieldCheck,
      title: 'Lifetime Termite & Borer Immunity',
      description: 'Termite infestation is a persistent challenge in timber-heavy regions. Wood-plastic composite and PVC are completely non-biodegradable for insects, ensuring lifetime peace of mind.',
    },
    {
      icon: Sparkles,
      title: '14 Categories Under One Roof',
      description: 'From structural WPC sheets and door frames to fluted louvers, PVC marble, and SPC flooring, find synchronized surfaces that work together without sourcing from multiple vendors.',
    },
    {
      icon: Users,
      title: 'Dedicated Selection Assistance',
      description: 'Visit our Kudlur, Kushalnagar showroom to feel textures, inspect physical profile cross-sections, and discuss thickness specifications directly with knowledgeable staff.',
    },
    {
      icon: Building2,
      title: 'Residential, Resort & Commercial Support',
      description: 'Whether you are finishing a private estate, renovating a coffee plantation homestay, or undertaking a large commercial building, we provide prompt estimates and logistics.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-2">
            Why Partner With Kshiti
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
            Engineered for Longevity in Karnataka Homes
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            We focus on proven interior composite materials that withstand local humidity while elevating your interior design aesthetic.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5 gap-6 xl:gap-8">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50/70 rounded-2xl p-6 border border-slate-200/80 hover:border-orange-300 hover:shadow-lg transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500/10 to-orange-500/20 text-orange-600 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 font-display">
                  {p.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {p.description}
                </p>
              </div>
            );
          })}

          {/* Quick Highlight Box */}
          <div className="bg-gradient-to-br from-red-600 to-orange-600 rounded-2xl p-6 text-white flex flex-col justify-between shadow-lg">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-orange-200">
                Direct Consultations
              </span>
              <h3 className="text-xl font-bold font-display mt-2 mb-2">
                Have Architectural Drawings or Site Measurements?
              </h3>
              <p className="text-xs text-orange-100 leading-relaxed">
                Share your square-footage breakdown with us on WhatsApp or in-person at Kudlur, Kushalnagar for an itemised bill of quantities.
              </p>
            </div>
            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-slate-900 rounded-full text-xs font-bold hover:bg-orange-50 transition-colors"
              >
                Get in Touch &rarr;
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
