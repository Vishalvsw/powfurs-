import React, { useState } from 'react';
import { buildWhatsAppLink } from '../data/pawfurrsData';
import { MessageCircle, X } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [tooltipDismissed, setTooltipDismissed] = useState(false);

  const defaultWhatsappUrl = buildWhatsAppLink(
    'Hi Pawfurrs! I visited your website and would like to know more about your products.'
  );

  return (
    <aside
      aria-label="WhatsApp quick chat"
      className="fixed bottom-5 right-5 z-40 flex items-end gap-3 select-none"
    >
      {/* Compact warm boutique tooltip */}
      {!tooltipDismissed && (
        <div className="hidden sm:flex items-center gap-2 bg-white text-[#244A3B] px-3.5 py-2 rounded-2xl shadow-lg border border-[#244A3B]/10 text-xs font-semibold animate-in fade-in slide-in-from-right-3 duration-300 max-w-xs">
          <span>Need help picking sizes or the Combo Box?</span>
          <button
            onClick={() => setTooltipDismissed(true)}
            className="text-neutral-400 hover:text-neutral-600 p-0.5 rounded-full"
            aria-label="Dismiss chat tip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={defaultWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
        aria-label="Chat with Pawfurrs on WhatsApp"
      >
        {/* Subtle pulsing background ring */}
        <span
          className="absolute -inset-1 rounded-full bg-[#25D366]/30 animate-ping opacity-40 pointer-events-none"
          aria-hidden="true"
        />

        <MessageCircle className="w-7 h-7 fill-white stroke-[#25D366] stroke-1" />

        {/* Small boutique micro-badge */}
        <span className="sr-only">Open WhatsApp chat</span>
      </a>
    </aside>
  );
};
