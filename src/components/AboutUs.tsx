import React from 'react';
import { Home, Compass, Hammer, Building } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';

export const AboutUs: React.FC = () => {
  const audiences = [
    {
      num: '01',
      icon: Home,
      title: 'Homeowners & Renovators',
      description:
        'Select moisture-proof, termite-immune boards and fluted louvers for modular kitchens, wardrobes, and living room walls.',
    },
    {
      num: '02',
      icon: Compass,
      title: 'Architects & Designers',
      description:
        'Access physical sample kits, acoustic wall slats, UV PVC marble sheets, and trim profiles for residential and resort specs.',
    },
    {
      num: '03',
      icon: Hammer,
      title: 'Carpenters & Contractors',
      description:
        'Work with calibrated WPC boards and extruded chaukats that machine cleanly with standard saws, screws, and CNC routers.',
    },
    {
      num: '04',
      icon: Building,
      title: 'Developers & Resorts',
      description:
        'Consistent bulk supply for estate cottages, homestays, apartments, and commercial interiors across Kodagu and Karnataka.',
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 bg-concrete-50 border-b-2 border-char-900">
      <div className="container-x">
        {/* Main About Story + Architectural Standards Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-6">
            <p className="eyebrow">05 / About Kshiti Enterprises</p>
            <h2 className="mt-4 h-display text-4xl sm:text-5xl leading-[0.94] text-char-950">
              Rooted in Kudlur, Kushalnagar.{' '}
              <span className="text-signal-700">Built for Endurance.</span>
            </h2>
            <div className="mt-6 space-y-4 text-base text-char-700 leading-relaxed">
              <p>
                <strong>{BUSINESS_CONFIG.brandName}</strong> is an interior materials trading house in Kudlur, Kushalnagar, Kodagu (Coorg), Karnataka, specializing in Wood Plastic Composites (WPC), Polyvinyl Chloride (PVC), high-density charcoal panels, and rigid-core SPC flooring.
              </p>
              <p>
                In the Western Ghats, relentless monsoon rain and elevated humidity quickly degrade conventional timber and commercial plywood. Our entire inventory is curated around moisture-proof, borer-immune polymer composites engineered for these regional conditions.
              </p>
              <p>
                We combine honest specification disclosures, hands-on sample inspection at our showroom, and rapid WhatsApp quotation support so builders and homeowners can specify materials with certainty.
              </p>
            </div>
          </div>

          {/* Crop-Marked Trading Profile Ledger */}
          <div className="lg:col-span-6">
            <div className="crop border-2 border-char-900 bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b-2 border-char-900 pb-4 mb-6">
                <span className="spec text-signal-700 font-medium">
                  Showroom &amp; Supply Standards
                </span>
                <span className="font-mono text-xs text-char-500">KUDLUR · 571232</span>
              </div>

              <div className="divide-y divide-concrete-200">
                <div className="py-4 first:pt-0">
                  <div className="font-display text-xl font-bold uppercase text-char-950">
                    Direct Showroom Inspection
                  </div>
                  <p className="text-sm text-char-600 mt-1 leading-relaxed">
                    Located opposite Unique Academy School, Kudlur, Kushalnagar with full-size sample doors, wall louvers, and finish boards.
                  </p>
                </div>

                <div className="py-4">
                  <div className="font-display text-xl font-bold uppercase text-char-950">
                    Verified Density &amp; Thickness
                  </div>
                  <p className="text-sm text-char-600 mt-1 leading-relaxed">
                    Every board, extruded chaukat, and sheet is supplied with transparent density, gauge, and composition specifications.
                  </p>
                </div>

                <div className="py-4 last:pb-0">
                  <div className="font-display text-xl font-bold uppercase text-char-950">
                    Karnataka Regional Dispatch
                  </div>
                  <p className="text-sm text-char-600 mt-1 leading-relaxed">
                    Supplying sites across Kushalnagar, Madikeri, Somwarpet, Virajpet, Shanivarasanthe, Sakleshpur, Hassan, and Mysuru.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t-2 border-dashed border-concrete-300 flex items-center justify-between font-mono text-xs text-char-600">
                <span>REGISTERED ENTITY</span>
                <span className="font-semibold text-char-950 uppercase">{BUSINESS_CONFIG.legalName}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Audiences We Serve — 4-Column Architectural Strip */}
        <div>
          <div className="mb-8">
            <p className="spec text-signal-700">Who We Serve</p>
            <h3 className="mt-2 h-display text-3xl sm:text-4xl text-char-950 leading-none">
              Material Support Across Every Project Role
            </h3>
          </div>

          <ul className="grid gap-0.5 border-2 border-char-900 bg-char-900 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((aud) => {
              const Icon = aud.icon;
              return (
                <li
                  key={aud.num}
                  className="bg-white p-6 flex flex-col justify-between hover:bg-concrete-50 transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between mb-5">
                      <span className="grid size-11 place-items-center bg-char-900 text-signal-500">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-char-500">{aud.num}</span>
                    </div>
                    <h4 className="h-display text-2xl text-char-950 leading-none mb-2.5">
                      {aud.title}
                    </h4>
                    <p className="text-sm text-char-600 leading-relaxed">
                      {aud.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
