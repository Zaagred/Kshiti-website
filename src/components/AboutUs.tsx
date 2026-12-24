import React, { useEffect, useRef, useState } from 'react';
import {
  Home,
  Compass,
  Hammer,
  Building,
  ArrowLeft,
  ArrowRight,
  User,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';

/**
 * Set this path once Sakshath's portrait image is uploaded to /public/assets/aistudio/...
 * e.g. '/assets/aistudio/sakshath.jpg'
 */
const OWNER_PHOTO_SRC =
  '/assets/aistudio/Screenshot_2026-12-24-13-56-18-078_com.instagram.android-edit.jpg_ba453541.jpeg';
const AUTO_ADVANCE_MS = 6000;

export const AboutUs: React.FC = () => {
  const [activePage, setActivePage] = useState<1 | 2>(1);
  const [cycleKey, setCycleKey] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const elapsedRef = useRef<{ cycleId: string; elapsed: number }>({
    cycleId: '1-0',
    elapsed: 0,
  });

  const cycleId = `${activePage}-${cycleKey}`;
  const isPaused = !isInView || isHovered;

  const goToPage = (page: 1 | 2) => {
    setActivePage(page);
    setCycleKey((k) => k + 1);
  };

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (elapsedRef.current.cycleId !== cycleId) {
      elapsedRef.current = { cycleId, elapsed: 0 };
    }
    if (isPaused) return;

    const remaining = Math.max(0, AUTO_ADVANCE_MS - elapsedRef.current.elapsed);
    const start = Date.now();
    const timeoutId = window.setTimeout(() => {
      elapsedRef.current = { cycleId: '', elapsed: 0 };
      setActivePage((prev) => (prev === 1 ? 2 : 1));
      setCycleKey((k) => k + 1);
    }, remaining);

    return () => {
      window.clearTimeout(timeoutId);
      if (elapsedRef.current.cycleId === cycleId) {
        elapsedRef.current.elapsed += Date.now() - start;
      }
    };
  }, [cycleId, isPaused]);

  const audiences = [
    {
      num: '01',
      icon: Home,
      title: 'Homeowners & Renovators',
      description:
        'Choose waterproof, termite-proof WPC door and window frames (Vascal), fluted wall cladding, stair and flooring cladding, decking, and railings.',
    },
    {
      num: '02',
      icon: Compass,
      title: 'Architects & Designers',
      description:
        'Inspect physical WPC cross-sections, colour options, beams and columns, structural pillars, wall cladding, and roofing profiles for residential and resort specs.',
    },
    {
      num: '03',
      icon: Hammer,
      title: 'Carpenters & Contractors',
      description:
        'Work with calibrated WPC door frames, window shutters, and cladding planks that cut, drill, and screw cleanly using standard woodworking tools.',
    },
    {
      num: '04',
      icon: Building,
      title: 'Developers & Resorts',
      description:
        'Reliable bulk WPC supply for estate cottages, homestays, pergolas, gates, balconies, and commercial projects across Kodagu and Karnataka.',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="py-20 sm:py-24 bg-concrete-50 border-b-2 border-char-900"
    >
      <div className="container-x">
        {/* Two-Page Architectural Navigation Bar */}
        <div className="relative flex flex-wrap items-center justify-between gap-4 mb-10 pb-5 border-b-2 border-char-900">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="About pages">
            <button
              type="button"
              role="tab"
              aria-selected={activePage === 1}
              onClick={() => goToPage(1)}
              data-active={activePage === 1 ? 'true' : 'false'}
              className="chip text-xs py-2 px-4"
            >
              <span>01 · The Man Behind Kshiti</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activePage === 2}
              onClick={() => goToPage(2)}
              data-active={activePage === 2 ? 'true' : 'false'}
              className="chip text-xs py-2 px-4"
            >
              <span>02 · About Kshiti Enterprises</span>
            </button>
          </div>

          <span className="font-mono text-xs text-char-600 uppercase tracking-[0.12em]">
            Page 0{activePage} / 02
          </span>

          <div
            key={cycleId}
            data-paused={isPaused ? 'true' : 'false'}
            aria-hidden="true"
            className="about-page-progress pointer-events-none absolute left-0 -bottom-[2px] h-[2px] w-full origin-left bg-signal-500"
          />
        </div>

        {activePage === 1 ? (
          /* PAGE 1: Owner's Portfolio */
          <div key="about-page-1" className="about-page-enter">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column: Heading & Message */}
              <div className="lg:col-span-7 order-2 lg:order-1">
                <p className="eyebrow">05 / Founder&apos;s Note</p>
                <h2 className="mt-4 h-display text-4xl sm:text-5xl lg:text-6xl leading-[0.92] text-char-950">
                  The Man Behind{' '}
                  <span className="text-signal-700">Kshiti</span>
                </h2>

                <div className="mt-7 space-y-5 text-base sm:text-lg text-char-700 leading-relaxed max-w-2xl">
                  <p>
                    With a clear vision for modern interiors and a commitment to quality, I lead Kshiti Enterprises with a focus on bringing thoughtfully selected WPC, PVC and interior materials to customers.
                  </p>
                  <p className="border-l-4 border-signal-500 pl-5 font-medium text-char-950">
                    My approach is simple: understand the need, offer the right products and build lasting trust.
                  </p>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => goToPage(2)}
                    className="btn btn-dark"
                  >
                    <span>Next: About Kshiti Enterprises</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right Column: Portrait Frame & Nameplate */}
              <div className="lg:col-span-5 order-1 lg:order-2">
                <div className="crop border-2 border-char-900 bg-white p-3.5 sm:p-4 max-w-md mx-auto lg:ml-auto lg:mr-0">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-concrete-100 border border-concrete-300 flex items-center justify-center">
                    {OWNER_PHOTO_SRC ? (
                      <img
                        src={OWNER_PHOTO_SRC}
                        alt="Sakshath, Proprietor of Kshiti Enterprises"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center px-6 text-char-500">
                        <div className="grid size-20 place-items-center bg-white border-2 border-concrete-300 mb-4">
                          <User className="size-10 text-char-400" aria-hidden="true" />
                        </div>
                        <p className="font-display text-lg font-bold uppercase tracking-[0.08em] text-char-800">
                          Owner Portrait
                        </p>
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-char-500">
                          Send your photo to place here
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3.5 border-t-2 border-char-900 text-center">
                    <p className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.06em] text-char-950 leading-none">
                      SAKSHATH{' '}
                      <span className="text-signal-500 mx-1" aria-hidden="true">
                        |
                      </span>{' '}
                      <span className="font-semibold text-char-700 text-base sm:text-lg normal-case tracking-normal">
                        Proprietor, Kshiti Enterprises
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* PAGE 2: Current About Kshiti Enterprises Content */
          <div key="about-page-2" className="about-page-enter">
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
                    <strong>{BUSINESS_CONFIG.brandName}</strong> is an architectural WPC materials supplier in Kudlur, Kushalnagar, Kodagu (Coorg), Karnataka, specializing in door and window frames (Vascal), window shutters, beams and columns, structural pillars, fluted wall cladding, exterior decking, railings, roofing tiles, and flooring cladding.
                  </p>
                  <p>
                    In the Western Ghats, relentless monsoon rain and elevated humidity quickly degrade conventional timber and commercial plywood. Our stocked range is built around waterproof, termite- and borer-proof 50/50 Wood Plastic Composite profiles engineered for regional weather.
                  </p>
                  <p>
                    We combine honest dimension and thickness specifications, hands-on sample inspection at our showroom, and prompt WhatsApp quotation support so builders and homeowners can choose WPC profiles with confidence.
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
                        Located opposite Unique Academy School, Kudlur, Kushalnagar with physical WPC samples of door frames, shutters, fluted wall cladding, decking, and railings.
                      </p>
                    </div>

                    <div className="py-4">
                      <div className="font-display text-xl font-bold uppercase text-char-950">
                        Verified Dimensions &amp; Composition
                      </div>
                      <p className="text-sm text-char-600 mt-1 leading-relaxed">
                        Every WPC frame, structural post, cladding plank, and roofing profile is supplied with clear width, thickness, colour, and 50/50 composition details.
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

            <div className="mt-10">
              <button
                type="button"
                onClick={() => goToPage(1)}
                className="btn btn-ghost"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>Back to The Man Behind Kshiti</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
