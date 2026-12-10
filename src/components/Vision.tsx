import visionImage from "../assets/images/vision_pet_owner_care_1792649045635.jpg";
import React, { useState } from 'react';
import { Heart, Sparkles, Feather, Smile } from 'lucide-react';

export const Vision: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  const pillars = [
    {
      title: 'Comfort',
      desc: 'Ergonomic cuts and soothing materials that make your pet feel cozy all day.',
      icon: Feather,
      color: '#244A3B',
      bgColor: 'bg-[#C8D8C0]/25',
    },
    {
      title: 'Care',
      desc: 'Thoughtful grooming essentials designed with pure, gentle wellness at heart.',
      icon: Heart,
      color: '#244A3B',
      bgColor: 'bg-[#F4B9A6]/30',
    },
    {
      title: 'Style',
      desc: 'Modern aesthetic pet accessories that look right at home in your space.',
      icon: Sparkles,
      color: '#244A3B',
      bgColor: 'bg-[#C8D8C0]/35',
    },
    {
      title: 'Fun',
      desc: 'Safe, stimulating toys that turn every afternoon into joyful play.',
      icon: Smile,
      color: '#244A3B',
      bgColor: 'bg-[#F4B9A6]/20',
    },
  ];

  return (
    <section id="vision" className="py-20 bg-white relative overflow-hidden border-y border-[#244A3B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Visual Column (5 cols) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              {/* Organic border backdrop */}
              <div
                className="absolute -inset-2.5 rounded-2xl bg-[#C8D8C0]/40 rotate-1 transform"
                aria-hidden="true"
              />

              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-[#244A3B]/10 aspect-4/3 sm:aspect-16/11 lg:aspect-4/3 bg-[#FFF9F2]">
                {!imgError ? (
                  <img
                    src={visionImage}
                    alt="Happy pet owner laughing and embracing her happy rescue dog in a sunlit living room"
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 bg-[#C8D8C0]/30 text-center">
                    <span className="font-semibold text-[#244A3B]">Pets are Family</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Copy Column (7 cols) */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            {/* Supporting Heading */}
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#244A3B]/70 mb-2">
              Our Vision
            </span>

            {/* Section Heading */}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#244A3B] tracking-tight mb-6">
              A Little More Love in Every Paw
            </h2>

            {/* Body Copy */}
            <div className="space-y-4 text-base sm:text-lg text-[#292B28]/85 leading-relaxed mb-8">
              <p>
                Pawfurrs is being created with one simple vision — to bring quality, useful and exciting
                pet products together in one place.
              </p>
              <p>
                We believe pets are family, and they deserve products that combine comfort, care, fun and
                style.
              </p>
              <p>
                Our aim is to create thoughtfully selected pet products and combo packages that make pets
                happy while making life easier for pet parents.
              </p>
            </div>

            {/* Closing statement quote block */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#FFF9F2] border border-[#244A3B]/15 mb-8">
              <p className="text-lg sm:text-xl font-bold text-[#244A3B] tracking-tight">
                “Comfort. Care. Style. Fun. All in one Pawfurrs experience.”
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {pillars.map((pillar) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex flex-col p-3.5 rounded-xl bg-[#FFF9F2] border border-[#244A3B]/10 hover:border-[#244A3B]/30 transition-colors"
                  >
                    <div
                      className={`w-9 h-9 rounded-lg ${pillar.bgColor} flex items-center justify-center text-[#244A3B] mb-2.5`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold text-[#244A3B]">{pillar.title}</span>
                    <span className="text-xs text-[#292B28]/70 mt-1 leading-snug">{pillar.desc}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
