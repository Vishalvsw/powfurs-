import React, { useState } from 'react';
import { PRODUCT_CATEGORIES, buildWhatsAppLink, ProductCategory } from '../data/pawfurrsData';
import { MessageCircle, Check, Eye, X } from 'lucide-react';

export const Products: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null);
  const [customNote, setCustomNote] = useState('');

  const handleOpenPreview = (cat: ProductCategory) => {
    setSelectedCategory(cat);
    setCustomNote('');
  };

  const handleClosePreview = () => {
    setSelectedCategory(null);
  };

  return (
    <section id="products" className="py-20 bg-[#FFF9F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#244A3B]/70 block mb-2">
            Curated Categories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#244A3B] tracking-tight mb-4">
            Little Things. Lots of Love.
          </h2>
          <p className="text-base sm:text-lg text-[#292B28]/75">
            Explore our thoughtfully selected essentials for every kind of paw personality.
          </p>
        </div>

        {/* 4 Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCT_CATEGORIES.map((category) => {
            const whatsappUrl = buildWhatsAppLink(category.whatsappMessage);

            return (
              <div
                key={category.id}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#244A3B]/10 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Product Imagery */}
                <div className="relative aspect-4/3 w-full overflow-hidden bg-[#244A3B]/5 cursor-pointer"
                  onClick={() => handleOpenPreview(category)}
                >
                  <img
                    src={category.image}
                    alt={category.alt}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/90 text-xs font-semibold text-[#244A3B] shadow-sm">
                      <Eye className="w-3.5 h-3.5" />
                      View Details
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Category Subtitle */}
                    <span className="text-xs font-bold uppercase tracking-wider text-[#244A3B]/60 block mb-1">
                      {category.subtitle}
                    </span>

                    {/* Card Title */}
                    <h3 className="text-xl font-bold text-[#244A3B] mb-2.5 group-hover:text-[#1a372c]">
                      {category.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-[#292B28]/75 leading-relaxed mb-4">
                      {category.description}
                    </p>

                    {/* Feature highlights */}
                    <ul className="space-y-1.5 mb-6">
                      {category.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#292B28]/80">
                          <Check className="w-3.5 h-3.5 text-[#244A3B] shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-4 border-t border-[#244A3B]/10 flex flex-col gap-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#244A3B] rounded-xl hover:bg-[#1a372c] active:scale-98 transition-all shadow-xs text-center"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C8D8C0]" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quiet Catalogue Note */}
        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-[#292B28]/60">
            Have a specific breed size or inquiry? Connect with our team directly on WhatsApp for tailored recommendations.
          </p>
        </div>
      </div>

      {/* Category Quick Preview Modal */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#244A3B]/15 relative animate-in zoom-in-95 duration-200"
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={handleClosePreview}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-[#292B28] shadow-xs transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-16/10 w-full overflow-hidden bg-slate-100">
              <img
                src={selectedCategory.image}
                alt={selectedCategory.alt}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#244A3B]/60">
                {selectedCategory.subtitle}
              </span>
              <h3 className="text-2xl font-bold text-[#244A3B] mt-1 mb-2">
                {selectedCategory.title}
              </h3>
              <p className="text-sm text-[#292B28]/80 leading-relaxed mb-4">
                {selectedCategory.description}
              </p>

              <div className="mb-4">
                <label className="block text-xs font-semibold text-[#292B28]/80 mb-1.5">
                  Optional: Add a note about your pet (breed, size, or questions)
                </label>
                <input
                  type="text"
                  placeholder="e.g. For an 8-month Cocker Spaniel, looking for medium size"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-[#244A3B]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#244A3B]/30"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClosePreview}
                  className="px-4 py-2.5 text-xs font-semibold text-[#292B28] hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <a
                  href={buildWhatsAppLink(
                    customNote.trim()
                      ? `${selectedCategory.whatsappMessage} Note: ${customNote.trim()}`
                      : selectedCategory.whatsappMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClosePreview}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#244A3B] rounded-xl hover:bg-[#1a372c] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C8D8C0]" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
