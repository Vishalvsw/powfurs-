import React, { useState, useEffect } from 'react';
import { Home, LayoutGrid, Gift, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../data/pawfurrsData';

type SectionTab = 'home' | 'products' | 'combo';

export const MobileBottomNav: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SectionTab>('home');
  const whatsappUrl = buildWhatsAppLink(
    'Hi Pawfurrs! I visited your website and would like to enquire about your products.'
  );

  useEffect(() => {
    const sections: SectionTab[] = ['home', 'products', 'combo'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 220;
      let current: SectionTab = 'home';

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveTab(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFF9F2]/95 backdrop-blur-md border-t border-[#244A3B]/15 shadow-[0_-4px_20px_rgba(36,74,59,0.08)] select-none"
    >
      <div className="grid grid-cols-4 h-14 max-w-md mx-auto">
        <a
          href="#home"
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
            activeTab === 'home' ? 'text-[#244A3B]' : 'text-[#292B28]/60 hover:text-[#244A3B]'
          }`}
        >
          <Home className={`w-5 h-5 ${activeTab === 'home' ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] font-semibold tracking-tight mt-0.5">Home</span>
        </a>

        <a
          href="#products"
          onClick={() => setActiveTab('products')}
          className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
            activeTab === 'products' ? 'text-[#244A3B]' : 'text-[#292B28]/60 hover:text-[#244A3B]'
          }`}
        >
          <LayoutGrid className={`w-5 h-5 ${activeTab === 'products' ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] font-semibold tracking-tight mt-0.5">Shop</span>
        </a>

        <a
          href="#combo"
          onClick={() => setActiveTab('combo')}
          className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
            activeTab === 'combo' ? 'text-[#244A3B]' : 'text-[#292B28]/60 hover:text-[#244A3B]'
          }`}
        >
          <Gift className={`w-5 h-5 ${activeTab === 'combo' ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] font-semibold tracking-tight mt-0.5">Combo</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center min-h-[44px] text-[#244A3B] transition-colors"
          aria-label="Enquire on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 stroke-[2] text-[#25D366]" />
          <span className="text-[10px] font-semibold tracking-tight mt-0.5">WhatsApp</span>
        </a>
      </div>
    </nav>
  );
};
