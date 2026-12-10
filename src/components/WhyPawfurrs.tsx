import React from 'react';
import { WHY_PAWFURRS_FEATURES } from '../data/pawfurrsData';
import { ShieldCheck, Heart, Sparkles, Smile } from 'lucide-react';

export const WhyPawfurrs: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    quality: <ShieldCheck className="w-6 h-6 text-[#244A3B]" />,
    comfort: <Heart className="w-6 h-6 text-[#244A3B]" />,
    care: <Sparkles className="w-6 h-6 text-[#244A3B]" />,
    fun: <Smile className="w-6 h-6 text-[#244A3B]" />,
  };

  return (
    <section className="py-20 bg-white border-b border-[#244A3B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#244A3B]/70 block mb-2">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#244A3B] tracking-tight">
            Made for Pets. Loved by Pet Parents.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_PAWFURRS_FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="p-8 rounded-2xl bg-[#FFF9F2] border border-[#244A3B]/10 flex flex-col items-start transition-all hover:border-[#244A3B]/25 hover:shadow-xs"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-[#244A3B]/10 shadow-xs flex items-center justify-center mb-6">
                {iconMap[feature.id]}
              </div>

              <h3 className="text-xl font-bold text-[#244A3B] mb-2 tracking-tight">
                {feature.title}
              </h3>

              <p className="text-sm text-[#292B28]/75 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
