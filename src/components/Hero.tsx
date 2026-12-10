import heroImage from "../assets/images/hero_pawfurrs_pets_1792649044091.jpg";
import React, { useState } from 'react';
import { BRAND_CONFIG, buildWhatsAppLink } from '../data/pawfurrsData';
import { MessageCircle, ArrowDown, Sparkles, Heart } from 'lucide-react';

export const Hero: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  const heroWhatsappUrl = buildWhatsAppLink(
    'Hi Pawfurrs! I visited your website and would like to know more about your products.'
  );

  return (
    <section id="home" className="relative overflow-hidden pt-6 pb-16 lg:py-20">
      {/* Decorative organic background shapes */}
      <div
        className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#C8D8C0]/25 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 rounded-full bg-[#F4B9A6]/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Brand Copy & Actions (7 cols on lg) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#244A3B] bg-[#C8D8C0]/35 px-3 py-1 rounded-md">
                {BRAND_CONFIG.eyebrow}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#244A3B] leading-[1.08] mb-3">
              PAWFURRS
            </h1>

            {/* Supporting Tagline */}
            <p className="text-xl sm:text-2xl font-semibold text-[#244A3B]/90 tracking-tight mb-5">
              Spoiling Pets Since Day 1.
            </p>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#292B28]/80 leading-relaxed max-w-xl mb-8">
              Everything your pet loves, packed with care. Discover thoughtfully selected clothing,
              grooming essentials, accessories and toys — all brought together for happier pets and
              happier pet parents.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-[#244A3B] rounded-xl hover:bg-[#1a372c] active:scale-98 transition-all shadow-md hover:shadow-lg text-center"
              >
                <span>Explore Our Products</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href={heroWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-[#244A3B] bg-white border border-[#244A3B]/20 rounded-xl hover:bg-[#FFF9F2] hover:border-[#244A3B]/40 active:scale-98 transition-all shadow-xs text-center"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                <span>Chat With Us on WhatsApp</span>
              </a>
            </div>

            {/* Brand Values / Visual Label */}
            <div className="pt-6 border-t border-[#244A3B]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#244A3B]/80">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#244A3B]" />
                Comfort
              </span>
              <span className="text-[#244A3B]/30">·</span>
              <span className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-[#F4B9A6]" />
                Care
              </span>
              <span className="text-[#244A3B]/30">·</span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#244A3B]" />
                Style
              </span>
              <span className="text-[#244A3B]/30">·</span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C8D8C0]" />
                Fun
              </span>
              <span className="text-[#244A3B]/30">·</span>
              <span className="text-xs font-medium text-[#292B28]/60">All in one boutique experience</span>
            </div>
          </div>

          {/* Right Column: Hero Visual Asset (5 cols on lg) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Background accent ring */}
              <div
                className="absolute -inset-3 rounded-3xl bg-linear-to-tr from-[#C8D8C0]/50 via-transparent to-[#F4B9A6]/30 -rotate-1 transform"
                aria-hidden="true"
              />

              <div className="relative rounded-2xl overflow-hidden bg-white shadow-xl border border-[#244A3B]/10 aspect-4/3 sm:aspect-16/10 lg:aspect-4/3">
                {!imageError ? (
                  <img
                    src={heroImage}
                    alt="Happy golden retriever puppy and fluffy cat sitting next to the luxury forest green Pawfurrs gift box"
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-102"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#244A3B]/5 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#244A3B] text-white flex items-center justify-center mb-3">
                      <Sparkles className="w-8 h-8 text-[#C8D8C0]" />
                    </div>
                    <span className="text-lg font-bold text-[#244A3B]">PAWFURRS</span>
                    <span className="text-xs text-[#292B28]/70 mt-1">Spoiling Pets Since Day 1.</span>
                  </div>
                )}

                {/* Subtle Floating Label Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-xl p-3 border border-[#244A3B]/10 shadow-sm flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-[#244A3B] uppercase tracking-wide">
                      The Pawfurrs Signature
                    </span>
                    <span className="text-[11px] text-[#292B28]/70">
                      Comfort · Care · Style · Fun
                    </span>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#244A3B] text-white">
                    Day 1
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
