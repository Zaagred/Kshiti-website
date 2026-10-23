import React from 'react';
import { Home, Compass, Hammer, Building } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';

export const AboutUs: React.FC = () => {
  const audiences = [
    {
      icon: Home,
      title: 'Homeowners & Renovators',
      description: 'We help you select moisture-proof, termite-immune boards and aesthetic louvers for durable modular kitchens, wardrobes, and TV feature walls.',
    },
    {
      icon: Compass,
      title: 'Interior Designers & Architects',
      description: 'Access complete sample kits, acoustic louver profiles, Italian PVC marble sheets, and modern trims to realize contemporary architectural concepts.',
    },
    {
      icon: Hammer,
      title: 'Carpenters & Contractors',
      description: 'Work with calibrated sheets and extruded door frames that handle standard woodworking tools, screws, adhesives, and CNC routing cleanly.',
    },
    {
      icon: Building,
      title: 'Builders & Commercial Developers',
      description: 'Reliable material supply for multi-unit apartments, hill resort cottages, homestays, and commercial office interiors across Karnataka.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-slate-50/70 border-t border-slate-100">
      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16">
        
        {/* Main About Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6">
            <div className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-2">
              About Kshiti Enterprises
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-6 text-balance">
              Rooted in Kudlur, Kushalnagar · Dedicated to Enduring Interiors
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              <p>
                <strong>Kshiti Enterprises</strong> is a premier interior materials supplier and trading house based in Kudlur, Kushalnagar, Kodagu (Coorg), Karnataka. We specialize in contemporary polymer-composite materials including Wood Plastic Composites (WPC), Polyvinyl Chloride (PVC), high-density charcoal panels, and rigid-core SPC flooring.
              </p>
              <p>
                Living in the Western Ghats means enduring months of relentless monsoon rainfall, heavy mist, and elevated humidity. Traditional timber and conventional plywood frequently suffer from moisture absorption, surface peeling, and termite decay. We founded our catalogue on products specifically engineered to solve these regional challenges.
              </p>
              <p>
                Our philosophy is simple: we provide honest product consultation, direct access to physical material samples, and swift enquiry-based assistance so you can build with confidence.
              </p>
            </div>
          </div>

          {/* Visual Showcase Box */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden bg-white border border-slate-200 p-6 sm:p-8 shadow-xl">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-orange-400/20 to-transparent pointer-events-none" />
              
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                Trading Profile &amp; Core Standards
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="font-bold text-slate-900 text-sm">Direct Showroom Presence</div>
                  <div className="text-xs text-slate-500 mt-1">
                    Located centrally in Kudlur, Kushalnagar, Kodagu with dedicated material displays and full-size sample doors.
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="font-bold text-slate-900 text-sm">Honest Material Specifications</div>
                  <div className="text-xs text-slate-500 mt-1">
                    Every board, sheet, and louver is supplied with verified density, thickness, and composition disclosures.
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="font-bold text-slate-900 text-sm">Karnataka Regional Logistics</div>
                  <div className="text-xs text-slate-500 mt-1">
                    Supplying projects across Kushalnagar, Kudlur, Madikeri, Somwarpet, Virajpet, Hassan, and neighbouring districts.
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span>Legal Business Entity:</span>
                <span className="font-semibold text-slate-900">{BUSINESS_CONFIG.legalName}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Audiences We Serve */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-10">
            <div className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-1">
              Who We Serve
            </div>
            <h3 className="text-2xl font-bold text-slate-900 font-display">
              Tailored Solutions for Every Stage of Construction
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {audiences.map((aud, idx) => {
              const Icon = aud.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-6 border border-slate-200/90 hover:border-orange-300 transition-colors shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900 mb-2 font-display">
                      {aud.title}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {aud.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
