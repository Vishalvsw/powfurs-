import visionImage from "../assets/images/vision_pet_owner_care_1792649045635.jpg";
import React, { useState } from 'react';
import { PawfurrsLogo } from './PawfurrsLogo';

export const AboutUs: React.FC = () => {
  const [imgErr, setImgErr] = useState(false);

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FFF9F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Photo (6 cols) */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative">
              {/* Organic background accent frame */}
              <div
                className="absolute -inset-3 rounded-3xl bg-[#C8D8C0]/35 -rotate-1 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#244A3B]/10 aspect-4/3 sm:aspect-16/11 lg:aspect-4/3 bg-white">
                {!imgErr ? (
                  <img
                    src={visionImage}
                    alt="A joyful pet owner and dog sharing a warm moment at home"
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                    onError={() => setImgErr(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#244A3B]/5 text-center">
                    <PawfurrsLogo size="lg" />
                    <span className="text-sm text-[#244A3B] mt-3 font-semibold">
                      Spoiling Pets Since Day 1.
                    </span>
                  </div>
                )}

                {/* Corner stamp */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-[#244A3B]/10 shadow-xs">
                  <span className="text-xs font-bold text-[#244A3B] tracking-wider uppercase block">
                    Our Roots
                  </span>
                  <span className="text-[11px] text-[#292B28]/70">
                    Boutique pet care & lifestyle
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy (6 cols) */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#244A3B]/70 block mb-2">
              Brand Origin
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#244A3B] tracking-tight mb-6">
              Our Story
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#292B28]/85 leading-relaxed mb-8">
              <p>
                Pawfurrs is a pet brand created for people who believe their pets deserve more than just products — they deserve care, comfort, style and happiness.
              </p>
              <p>
                We are starting our journey with carefully selected pet clothing, grooming products, accessories and toys.
              </p>
              <p>
                Our signature Pawfurrs Combo brings these different pet essentials together in one convenient package.
              </p>
              <p>
                As Pawfurrs grows, our goal is to continue introducing products that make pets happier and pet parenting easier.
              </p>
            </div>

            {/* Closing Tagline Lockup */}
            <div className="pt-6 border-t border-[#244A3B]/15 flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#244A3B] tracking-tight">
                  Pawfurrs — Spoiling Pets Since Day 1.
                </p>
                <span className="text-xs text-[#292B28]/60 mt-1 block">
                  Thoughtfully selected essentials for modern pet families
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
