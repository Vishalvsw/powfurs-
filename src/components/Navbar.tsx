import React, { useState, useEffect } from 'react';
import { PawfurrsLogo } from './PawfurrsLogo';
import { BRAND_CONFIG, buildWhatsAppLink } from '../data/pawfurrsData';
import { Instagram, Facebook, Menu, X, MessageCircle } from 'lucide-react';

interface NavbarProps {
  onOpenSettings?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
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
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FFF9F2]/95 backdrop-blur-md shadow-xs border-b border-[#244A3B]/10 py-3'
          : 'bg-[#FFF9F2] py-4 md:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            className="group flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244A3B] rounded-lg transition-transform active:scale-95"
            aria-label="Pawfurrs Home"
          >
            <PawfurrsLogo size="md" />
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#292B28]/80">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-[#244A3B] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#244A3B] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Social & Primary Action */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            {/* Social Icons */}
            <div className="flex items-center gap-1.5 text-[#292B28]/70 mr-2">
              <a
                href={BRAND_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-[#C8D8C0]/30 hover:text-[#244A3B] transition-colors"
                aria-label="Pawfurrs Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-[#C8D8C0]/30 hover:text-[#244A3B] transition-colors"
                aria-label="Pawfurrs Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>

            {/* Primary Action Button */}
            <a
              href={defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#244A3B] rounded-xl hover:bg-[#1a372c] active:scale-98 transition-all shadow-xs hover:shadow-md whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#C8D8C0]" />
              <span>Chat With Us</span>
            </a>
          </div>

          {/* Mobile Menu & Direct WhatsApp Action */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#244A3B] rounded-lg"
              aria-label="WhatsApp Chat"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#C8D8C0]" />
              <span>Chat</span>
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#292B28] hover:bg-[#C8D8C0]/30 transition-colors"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-[#244A3B]/10 bg-[#FFF9F2] px-6 py-5 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-base font-medium text-[#292B28] hover:text-[#244A3B] transition-colors border-b border-[#244A3B]/5"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-4 flex items-center justify-between">
              <span className="text-xs text-[#292B28]/60 uppercase tracking-wider font-semibold">
                Follow Us
              </span>
              <div className="flex items-center gap-3 text-[#244A3B]">
                <a
                  href={BRAND_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-full bg-[#C8D8C0]/20"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={BRAND_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-full bg-[#C8D8C0]/20"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

            <a
              href={defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 w-full py-3 text-sm font-semibold text-white bg-[#244A3B] rounded-xl"
            >
              <MessageCircle className="w-4 h-4 text-[#C8D8C0]" />
              Chat With Us on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
