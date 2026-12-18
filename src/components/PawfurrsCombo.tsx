import React, { useState, useRef, useEffect } from 'react';
import { buildWhatsAppLink } from '../data/pawfurrsData';
import { MessageCircle, ChevronLeft, ChevronRight, CheckCircle2, Ruler } from 'lucide-react';
import type { SizeGuideTab } from './SizeGuideModal';

export type ComboPackageId = 'premium-combo' | 'new-pet-kit' | 'customise-combo';

interface ComboShowcaseItem {
  id: ComboPackageId;
  number: string;
  tabLabel: string;
  title: string;
  tagline: string;
  description: string;
  pillars: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

const COMBO_PACKAGES: ComboShowcaseItem[] = [
  {
    id: 'premium-combo',
    number: '01',
    tabLabel: 'Premium Combo',
    title: 'Pawfurrs Premium Combo',
    tagline: 'Because your fur baby deserves a little extra luxury.',
    description:
      'Give your pets the ultimate pampering experience with our Premium Combo. A thoughtfully curated collection of stylish clothing, grooming essentials, playful toys and everyday accessories, packed with love in a premium gift box.',
    pillars: 'Luxury • Comfort • Care • Happiness',
    image: '/assets/aistudio/1.Pawfurrs_Premium_Combo_1a914b9c.jpeg',
    imageAlt:
      'Pawfurrs Premium Combo featuring a golden retriever and cat beside a navy and gold gift box with clothing, grooming bottles, harness, brush glove, and plush toys',
    whatsappMessage:
      "Hi Pawfurrs! I'd like to enquire about the 1. Pawfurrs Premium Combo. Please share more details.",
  },
  {
    id: 'new-pet-kit',
    number: '02',
    tabLabel: 'New Pet Kit',
    title: 'Pawfurrs New Pet Kit',
    tagline: 'A little welcome gift for a lifetime of love.',
    description:
      'Welcoming a new puppy or kitten? Make their first days extra special with our New Pet Kit. Everything a new pet parent needs to begin their journey, from grooming essentials and clothing to toys, feeding accessories and everyday care products.',
    pillars: 'Welcome • Care • Play • Bond',
    image: '/assets/aistudio/2.Pawfurrs_New_Pet_Kit_Combo_f422382c.png',
    imageAlt:
      'Pawfurrs New Pet Kit Combo with a golden retriever, puppy, tabby cat, and kitten around a gift box holding t-shirts, grooming tools, feeding bowl, collar, leash, and toys',
    whatsappMessage:
      "Hi Pawfurrs! I'd like to enquire about the 2. Pawfurrs New Pet Kit. Please share more details.",
  },
  {
    id: 'customise-combo',
    number: '03',
    tabLabel: 'Customise Combo',
    title: 'Pawfurrs Customise Your Combo',
    tagline: 'Your pet. Your choices. Your perfect combo.',
    description:
      "Why settle for ready-made when you can create your own? Choose your favourite pet clothing, toys, grooming products and accessories to build a personalised Pawfurrs box. Mix, match and customise a combo that perfectly suits your pet's personality and needs.",
    pillars: 'Choose • Mix • Match • Personalise',
    image: '/assets/aistudio/3.Pawfurrs_Customise_Your_Combo_b3654a76.jpeg',
    imageAlt:
      'Pawfurrs Customise Kit Combo showing how to build your own Pawfurrs box with clothing, grooming, toys, accessories, feeding essentials, and care essentials',
    whatsappMessage:
      "Hi Pawfurrs! I'd like to enquire about the 3. Pawfurrs Customise Your Combo and build a personalised box for my pet.",
  },
];

interface PawfurrsComboProps {
  activeComboId?: ComboPackageId | null;
  onOpenSizeGuide?: (tab?: SizeGuideTab, chartMode?: 'clothing' | 'collar') => void;
}

export const PawfurrsCombo: React.FC<PawfurrsComboProps> = ({ activeComboId, onOpenSizeGuide }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!activeComboId) return;
    const matchIndex = COMBO_PACKAGES.findIndex((c) => c.id === activeComboId);
    if (matchIndex !== -1) {
      setActiveIndex(matchIndex);
    }
  }, [activeComboId]);

  const totalSlides = COMBO_PACKAGES.length;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    dragStartX.current = e.touches[0].clientX;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (dragStartX.current === null) return;
    setDragOffset(e.touches[0].clientX - dragStartX.current);
  };

  const finishDrag = () => {
    if (dragStartX.current === null) return;
    const threshold = 45;
    if (dragOffset <= -threshold) {
      goNext();
    } else if (dragOffset >= threshold) {
      goPrev();
    }
    dragStartX.current = null;
    setDragOffset(0);
    setIsDragging(false);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    if ((e.target as HTMLElement).closest('a, button')) return;
    dragStartX.current = e.clientX;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || dragStartX.current === null) return;
    setDragOffset(e.clientX - dragStartX.current);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
  };

  return (
    <section
      id="combo"
      className="py-10 sm:py-12 lg:py-14 bg-[#244A3B] text-white relative overflow-hidden"
    >
      {/* Subtle decorative ambient shapes */}
      <div
        className="absolute top-0 right-1/4 w-72 h-72 bg-[#C8D8C0]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-10 w-64 h-64 bg-[#F4B9A6]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Section Header */}
        <div className="text-left sm:text-center max-w-2xl sm:mx-auto mb-5 sm:mb-7">
          <span className="inline-block text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#C8D8C0] mb-1.5">
            The Signature Pawfurrs Experience
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-1.5">
            The Pawfurrs Combo
          </h2>
          <p className="text-xs sm:text-sm lg:text-base text-white/80">
            Slide to explore our three signature boxes and enquire directly on WhatsApp.
          </p>
        </div>

        {/* Slide Selector Tabs */}
        <div
          className="grid grid-cols-3 gap-1.5 sm:gap-2 max-w-xl mx-auto mb-4 sm:mb-6 select-none"
          role="tablist"
          aria-label="Choose a Pawfurrs combo slide"
        >
          {COMBO_PACKAGES.map((combo, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={combo.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`min-h-[42px] px-2 sm:px-3 py-2 rounded-xl text-[11px] sm:text-xs font-semibold transition-all border truncate ${
                  isActive
                    ? 'bg-[#C8D8C0] text-[#244A3B] border-[#C8D8C0] shadow-sm font-bold'
                    : 'bg-white/8 text-white/80 border-white/15 hover:bg-white/15'
                }`}
              >
                <span className="hidden sm:inline opacity-70 mr-1 tabular-nums">{combo.number}.</span>
                <span>{combo.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Carousel Wrapper with Desktop Side Arrows */}
        <div
          className="relative"
          onKeyDown={handleKeyDown}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Pawfurrs Combo Packages"
        >
          {/* Desktop Previous Arrow */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous combo slide"
            className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-white text-[#244A3B] shadow-lg hover:bg-[#C8D8C0] active:scale-95 transition-all absolute left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Desktop Next Arrow */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next combo slide"
            className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-white text-[#244A3B] shadow-lg hover:bg-[#C8D8C0] active:scale-95 transition-all absolute right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Slide Viewport */}
          <div
            className={`overflow-hidden rounded-2xl sm:rounded-3xl border border-white/15 bg-white/7 shadow-2xl select-none touch-pan-y ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab md:cursor-grab'
            }`}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={finishDrag}
            onTouchCancel={finishDrag}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerLeave={finishDrag}
          >
            <div
              className={`flex ${isDragging ? '' : 'transition-transform duration-500 ease-out'}`}
              style={{
                transform: `translateX(calc(-${activeIndex * 100}% + ${dragOffset}px))`,
              }}
            >
              {COMBO_PACKAGES.map((combo) => {
                const whatsappUrl = buildWhatsAppLink(combo.whatsappMessage);

                return (
                  <article
                    key={combo.id}
                    aria-label={`${combo.number}. ${combo.title}`}
                    className="w-full shrink-0 p-4 sm:p-6 lg:p-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 lg:gap-9 items-center">
                      {/* Square Combo Artwork (Uncropped & compactly sized) */}
                      <div className="md:col-span-5 lg:col-span-5 flex justify-center">
                        <div className="w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[390px] aspect-square rounded-2xl overflow-hidden bg-[#FFF9F2] border border-white/20 shadow-lg">
                          <img
                            src={combo.image}
                            alt={combo.imageAlt}
                            draggable={false}
                            className="w-full h-full object-cover object-center pointer-events-none"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>

                      {/* Slide Copy & WhatsApp Action */}
                      <div className="md:col-span-7 lg:col-span-7 flex flex-col justify-center text-left">
                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8D8C0] mb-1.5 tabular-nums">
                          Combo {combo.number} of 0{totalSlides}
                        </span>

                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white leading-tight mb-1.5">
                          {combo.title}
                        </h3>

                        <p className="text-sm sm:text-base lg:text-lg font-semibold text-[#C8D8C0] mb-3">
                          {combo.tagline}
                        </p>

                        <p className="text-xs sm:text-sm lg:text-[15px] text-white/85 leading-relaxed mb-4 sm:mb-5">
                          {combo.description}
                        </p>

                        <div className="py-2.5 sm:py-3 border-y border-white/15 mb-4 sm:mb-5">
                          <p className="text-[11px] sm:text-xs font-bold tracking-wider uppercase text-[#F4B9A6]">
                            {combo.pillars}
                          </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold text-[#244A3B] bg-[#C8D8C0] hover:bg-[#d8e5d2] active:scale-98 rounded-xl transition-all shadow-md"
                          >
                            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#244A3B]" />
                            <span>Enquire on WhatsApp</span>
                          </a>

                          {onOpenSizeGuide && (
                            <button
                              type="button"
                              onClick={() => onOpenSizeGuide('finder', 'clothing')}
                              className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-xl transition-all active:scale-98"
                            >
                              <Ruler className="w-4 h-4 text-[#C8D8C0]" />
                              <span>Size Guide</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Bottom Controls: Prev / Dots / Next */}
          <div className="mt-4 sm:mt-5 flex items-center justify-between sm:justify-center gap-4 select-none">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous combo"
              className="md:hidden min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl bg-white/10 border border-white/15 text-white active:scale-95 transition-transform"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {COMBO_PACKAGES.map((combo, index) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={combo.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to ${combo.title}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isActive ? 'w-8 bg-[#C8D8C0]' : 'w-2.5 bg-white/30 hover:bg-white/55'
                    }`}
                  />
                );
              })}
              <span className="ml-2 text-xs font-semibold text-white/75 tabular-nums">
                {activeIndex + 1} / {totalSlides}
              </span>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next combo"
              className="md:hidden min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl bg-white/10 border border-white/15 text-white active:scale-95 transition-transform"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Compact Supporting Strip */}
        <div className="mt-6 sm:mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 text-[11px] sm:text-xs text-white/85 font-medium">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#C8D8C0] shrink-0" />
            Curated for all dog &amp; cat breeds
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#C8D8C0] shrink-0" />
            Direct guidance via WhatsApp
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#C8D8C0] shrink-0" />
            Premium gift box included
          </span>
        </div>
      </div>
    </section>
  );
};
