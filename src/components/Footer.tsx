import React, { useState } from 'react';
import { PawfurrsLogo } from './PawfurrsLogo';
import { BRAND_CONFIG, buildWhatsAppLink } from '../data/pawfurrsData';
import { Instagram, Facebook, Youtube, MessageCircle, Heart, X } from 'lucide-react';

export const Footer: React.FC = () => {
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Our Vision', href: '#vision' },
    { label: 'Products', href: '#products' },
    { label: 'Pawfurrs Combo', href: '#combo' },
    { label: 'About Us', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const defaultWhatsappUrl = buildWhatsAppLink(
    'Hi Pawfurrs! I visited your website and would like to know more about your products.'
  );

  return (
    <footer className="bg-[#1f3f33] text-white pt-16 pb-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-white/15">
          {/* Brand Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="mb-4">
                <PawfurrsLogo size="md" isLight={true} />
              </div>
              <p className="text-base font-semibold text-[#C8D8C0] mb-3">
                Spoiling Pets Since Day 1.
              </p>
              <p className="text-sm text-white/75 leading-relaxed max-w-sm mb-6">
                Pawfurrs brings quality, useful and exciting pet products together. Thoughtfully selected pet clothing, grooming essentials, accessories and toys — all in one signature experience.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href={BRAND_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C8D8C0] hover:text-[#244A3B] transition-colors flex items-center justify-center text-white"
                aria-label="Pawfurrs Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C8D8C0] hover:text-[#244A3B] transition-colors flex items-center justify-center text-white"
                aria-label="Pawfurrs Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={BRAND_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C8D8C0] hover:text-[#244A3B] transition-colors flex items-center justify-center text-white"
                aria-label="Pawfurrs YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#C8D8C0] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column (4 cols) */}
          <div className="lg:col-span-4">
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#C8D8C0] mb-4">
              Get in Touch
            </h4>
            <div className="space-y-2.5 text-sm text-white/80 mb-6">
              <p className="flex items-center gap-2">
                <span className="text-[#C8D8C0]">WhatsApp:</span>
                <a
                  href={defaultWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-white font-medium"
                >
                  {BRAND_CONFIG.displayWhatsappNumber}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#C8D8C0]">Phone:</span>
                <span>{BRAND_CONFIG.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#C8D8C0]">Email:</span>
                <a href={`mailto:${BRAND_CONFIG.email}`} className="hover:underline text-white">
                  {BRAND_CONFIG.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#C8D8C0]">Location:</span>
                <span>{BRAND_CONFIG.location}</span>
              </p>
            </div>

            <a
              href={defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#244A3B] bg-[#C8D8C0] hover:bg-white rounded-xl transition-all shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-[#244A3B]" />
              <span>Direct WhatsApp Inquiry</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© Pawfurrs. All Rights Reserved.</p>

          <div className="flex items-center gap-6">
            <button
              onClick={() => setPrivacyModalOpen(true)}
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
            <span className="flex items-center gap-1 text-white/70">
              Made with <Heart className="w-3.5 h-3.5 text-[#F4B9A6] fill-[#F4B9A6]" /> for pets
            </span>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      {privacyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs text-[#292B28]">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl border border-neutral-200">
            <button
              onClick={() => setPrivacyModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-neutral-500 hover:text-black rounded-full"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold text-[#244A3B] mb-4">
              Pawfurrs Privacy Policy
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-neutral-700 leading-relaxed max-h-96 overflow-y-auto pr-2">
              <p>
                At Pawfurrs, we respect the privacy of pet parents visiting our website. This brand showcase website does not process credit cards, maintain customer shopping carts, or store personal database profiles.
              </p>
              <p>
                When you choose to contact us via WhatsApp or Email, the details you share are strictly used to assist you with your pet product enquiries, size recommendations, and order inquiries.
              </p>
              <p>
                We do not sell, rent, or trade your personal contact details with third-party advertising companies. For questions, reach out to {BRAND_CONFIG.email}.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-200 flex justify-end">
              <button
                onClick={() => setPrivacyModalOpen(false)}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#244A3B] rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
