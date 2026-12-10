import comboImage from "../assets/images/combo_pawfurrs_giftbox_1792649047708.jpg";
import React, { useState } from 'react';
import { COMBO_ITEMS, buildWhatsAppLink } from '../data/pawfurrsData';
import { MessageCircle, Sparkles, CheckCircle2, Gift, Shirt, Scissors, ShieldCheck, HeartHandshake } from 'lucide-react';

export const PawfurrsCombo: React.FC = () => {
  const [activeItem, setActiveItem] = useState<string>('combo-1');

  const comboWhatsappUrl = buildWhatsAppLink(
    "Hi Pawfurrs! I'm interested in the Pawfurrs Pet Combo Package. I would like to know more about it."
  );

  const itemIcons: Record<string, React.ReactNode> = {
    'combo-1': <Shirt className="w-5 h-5 text-[#C8D8C0]" />,
    'combo-2': <Scissors className="w-5 h-5 text-[#C8D8C0]" />,
    'combo-3': <ShieldCheck className="w-5 h-5 text-[#C8D8C0]" />,
    'combo-4': <Sparkles className="w-5 h-5 text-[#C8D8C0]" />,
  };

  return (
    <section id="combo" className="py-20 lg:py-28 bg-[#244A3B] text-white relative overflow-hidden">
      {/* Decorative ambient elements */}
      <div
        className="absolute top-0 right-1/4 w-96 h-96 bg-[#C8D8C0]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-10 w-80 h-80 bg-[#F4B9A6]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C8D8C0] bg-white/10 px-3.5 py-1 rounded-md">
              THE SIGNATURE PAWFURRS EXPERIENCE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-3">
            The Pawfurrs Combo
          </h2>

          <p className="text-xl sm:text-2xl font-semibold text-[#C8D8C0] mb-4">
            Four Essentials. One Special Package.
          </p>

          <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            A thoughtfully created combination of style, care, everyday essentials and fun for your pet — packed together in one Pawfurrs experience.
          </p>
        </div>

        {/* Central Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center mb-16">
          {/* Left / Center: Large Premium Gift Box Photography (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden bg-black/20 p-2 sm:p-3 border border-white/15 shadow-2xl">
              <div className="relative rounded-2xl overflow-hidden aspect-16/10 sm:aspect-16/9 bg-[#1a372c]">
                <img
                  src={comboImage}
                  alt="The Pawfurrs Signature Combo gift box open showing pet clothing, bamboo brush, collar and rope toy"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />

                {/* Overlaid Badge */}
                <div className="absolute top-4 left-4 bg-[#244A3B]/80 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/20 flex items-center gap-2">
                  <Gift className="w-4 h-4 text-[#C8D8C0]" />
                  <span className="text-xs font-bold tracking-wider uppercase text-white">
                    4-in-1 Curated Box
                  </span>
                </div>
              </div>

              {/* Four interactive thumbnail tabs below the box */}
              <div className="mt-3 grid grid-cols-4 gap-2">
                {COMBO_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveItem(item.id)}
                    className={`py-2 px-1 text-center rounded-xl transition-all border ${
                      activeItem === item.id
                        ? 'bg-white text-[#244A3B] border-white font-bold shadow-md'
                        : 'bg-white/5 hover:bg-white/10 text-white/80 border-white/10'
                    }`}
                  >
                    <span className="text-[10px] block opacity-70 tracking-wider">ITEM {item.number}</span>
                    <span className="text-xs truncate block font-medium">{item.category}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Item Breakdown & Story Callout (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between pb-3 border-b border-white/15">
                <span className="text-xs uppercase font-bold tracking-widest text-[#C8D8C0]">
                  What's Inside Every Box
                </span>
                <span className="text-xs font-semibold text-white/70">
                  Ready to Gift or Enjoy
                </span>
              </div>

              {/* 4 Items List */}
              <div className="space-y-3">
                {COMBO_ITEMS.map((item) => {
                  const isSelected = activeItem === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setActiveItem(item.id)}
                      className={`cursor-pointer p-4 rounded-xl transition-all border ${
                        isSelected
                          ? 'bg-white/15 border-[#C8D8C0] translate-x-1 shadow-md'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-[#244A3B] border border-white/20 shrink-0">
                          {itemIcons[item.id]}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-bold text-white tracking-tight">
                              {item.title}
                            </h4>
                            <span className="text-xs font-semibold text-[#C8D8C0]">
                              {item.category}
                            </span>
                          </div>
                          <p className="text-xs text-white/80 mt-1 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Packaging Highlights */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 mb-8 flex items-center gap-3">
              <HeartHandshake className="w-5 h-5 text-[#C8D8C0] shrink-0" />
              <p className="text-xs text-white/85 leading-snug">
                Packaged in our signature keepsake forest-green box with gold foil lettering, branded tissue paper, and satin ribbon.
              </p>
            </div>

            {/* CTA Box */}
            <div className="flex flex-col gap-3">
              <a
                href={comboWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-bold text-[#244A3B] bg-[#C8D8C0] hover:bg-[#d8e5d2] active:scale-98 rounded-xl transition-all shadow-lg hover:shadow-xl text-center"
              >
                <MessageCircle className="w-5 h-5 text-[#244A3B]" />
                <span>Enquire About Pawfurrs Combo on WhatsApp</span>
              </a>

              <p className="text-center text-xs text-[#C8D8C0]/80">
                “Curious about the combo? We would love to tell you more.”
              </p>
            </div>
          </div>
        </div>

        {/* Supporting Guarantees Strip */}
        <div className="pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <CheckCircle2 className="w-5 h-5 text-[#C8D8C0] shrink-0" />
            <span className="text-xs sm:text-sm text-white/90 font-medium">
              Curated for all dog & cat breeds
            </span>
          </div>
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <CheckCircle2 className="w-5 h-5 text-[#C8D8C0] shrink-0" />
            <span className="text-xs sm:text-sm text-white/90 font-medium">
              Direct guidance on sizing & materials via WhatsApp
            </span>
          </div>
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <CheckCircle2 className="w-5 h-5 text-[#C8D8C0] shrink-0" />
            <span className="text-xs sm:text-sm text-white/90 font-medium">
              Beautiful presentation box included
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
