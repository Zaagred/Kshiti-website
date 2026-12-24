import React from 'react';
import { ArrowRight } from 'lucide-react';
import ModelViewer from './ModelViewer';

const HERO_MODEL_URL = '/assets/models/frame3_walnut.glb';

interface HeroSectionProps {
  onExploreCatalogue: () => void;
  onOpenEnquiryModal?: () => void;
  onSelectProductById?: (productId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCatalogue,
}) => {
  return (
    <section className="bg-black relative overflow-hidden text-white">
      <div className="w-full min-h-[680px] flex flex-col justify-between">
        <div className="container-x relative pt-32 sm:pt-36 lg:pt-44 pb-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 xl:col-span-7">
              <p className="eyebrow eyebrow-light">
                Kudlur, Kushalnagar · Kodagu, Karnataka
              </p>

              <h1 className="mt-6 h-display text-[3.25rem] leading-[0.88] sm:text-7xl xl:text-[5.25rem] text-white">
                Transform Your Space.{' '}
                <span className="block text-signal-500 mt-1">
                  Elevate Your Interiors.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-concrete-300">
                WPC door and window frames, window shutters, beams and columns, fluted wall cladding, decking, railings, roofing tiles, and interior flooring cladding built for homes, resorts, and commercial builds across Karnataka.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onExploreCatalogue}
                  className="btn btn-signal btn-lg"
                >
                  <span>Explore Catalogue</span>
                  <ArrowRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 xl:col-span-5 relative z-10">
              <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[440px]">
                <ModelViewer
                  url={HERO_MODEL_URL}
                  width="100%"
                  height="100%"
                  environment="studio"
                  exposure={1.15}
                  autoRotate
                  fit={0.8}
                  startAngle={-30}
                  tilt={10}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Full-Width 4-Column Product Characteristics Strip */}
        <div className="border-t border-white/15">
          <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
            <div className="py-7 pr-4">
              <dt className="spec text-concrete-300">Waterproof Core</dt>
              <dd className="mt-2 font-display text-4xl sm:text-5xl font-bold text-white tabular-nums">
                100<span className="text-signal-500">%</span>
              </dd>
              <dd className="mt-1 text-xs sm:text-sm text-concrete-400">
                Moisture &amp; weather resistant
              </dd>
            </div>

            <div className="py-7 border-l border-white/15 pl-6 sm:pl-8">
              <dt className="spec text-concrete-300">Termite &amp; Borer Proof</dt>
              <dd className="mt-2 font-display text-4xl sm:text-5xl font-bold text-white tabular-nums">
                100<span className="text-signal-500">%</span>
              </dd>
              <dd className="mt-1 text-xs sm:text-sm text-concrete-400">
                Immune to termites &amp; borers
              </dd>
            </div>

            <div className="py-7 pr-4 border-t lg:border-t-0 lg:border-l border-white/15 lg:pl-8">
              <dt className="spec text-concrete-300">WPC Composition</dt>
              <dd className="mt-2 font-display text-4xl sm:text-5xl font-bold text-white tabular-nums">
                50<span className="text-signal-500">/</span>50
              </dd>
              <dd className="mt-1 text-xs sm:text-sm text-concrete-400">
                50% plastic &amp; 50% sawdust
              </dd>
            </div>

            <div className="py-7 border-l border-t lg:border-t-0 border-white/15 pl-6 sm:pl-8">
              <dt className="spec text-concrete-300">Warp, Rot &amp; Swell</dt>
              <dd className="mt-2 font-display text-4xl sm:text-5xl font-bold text-white tabular-nums">
                0<span className="text-signal-500">%</span>
              </dd>
              <dd className="mt-1 text-xs sm:text-sm text-concrete-400">
                Low-maintenance durability
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};