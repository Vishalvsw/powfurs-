import React, { useState } from 'react';
import { BRAND_CONFIG, buildWhatsAppLink } from '../data/pawfurrsData';
import { MessageCircle, Instagram, Phone, Mail, MapPin, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [petName, setPetName] = useState('');
  const [petCategory, setPetCategory] = useState('All');
  const [messageNote, setMessageNote] = useState('');

  const generateDynamicWhatsAppUrl = () => {
    let text = 'Hi Pawfurrs!';
    if (petName.trim()) {
      text += ` I have a lovely pet named ${petName.trim()}.`;
    }
    if (petCategory !== 'All') {
      text += ` I'm inquiring about ${petCategory}.`;
    } else {
      text += " I visited your website and would like to know more about your products.";
    }
    if (messageNote.trim()) {
      text += ` Note: ${messageNote.trim()}`;
    }
    return buildWhatsAppLink(text);
  };

  const directWhatsappUrl = buildWhatsAppLink(
    'Hi Pawfurrs! I visited your website and would like to know more about your products.'
  );

  return (
    <section id="contact" className="py-20 lg:py-24 bg-white relative border-t border-[#244A3B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#244A3B]/70 block mb-2">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#244A3B] tracking-tight mb-4">
            Let's Talk About Your Pet
          </h2>
          <p className="text-base sm:text-lg text-[#292B28]/75">
            Looking for something special for your furry friend? Connect with Pawfurrs directly. We would be happy to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Contact Cards & Primary Action Buttons (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* WhatsApp Card */}
              <div className="p-5 rounded-2xl bg-[#FFF9F2] border border-[#244A3B]/10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#244A3B] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-[#C8D8C0]" />
                </div>
                <div>
                  <span className="text-xs uppercase font-bold text-[#244A3B]/70 tracking-wider block">
                    WhatsApp
                  </span>
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-[#244A3B] hover:underline"
                  >
                    {BRAND_CONFIG.displayWhatsappNumber}
                  </a>
                  <span className="text-[11px] text-[#292B28]/60 block mt-0.5">
                    Fastest response time
                  </span>
                </div>
              </div>

              {/* Phone Card */}
              <div className="p-5 rounded-2xl bg-[#FFF9F2] border border-[#244A3B]/10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#244A3B] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#C8D8C0]" />
                </div>
                <div>
                  <span className="text-xs uppercase font-bold text-[#244A3B]/70 tracking-wider block">
                    Phone
                  </span>
                  <span className="text-sm font-bold text-[#244A3B] block">
                    {BRAND_CONFIG.phone}
                  </span>
                  <span className="text-[11px] text-[#292B28]/60 block mt-0.5">
                    Mon – Sat, 9am – 6pm
                  </span>
                </div>
              </div>

              {/* Email Card */}
              <div className="p-5 rounded-2xl bg-[#FFF9F2] border border-[#244A3B]/10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#244A3B] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#C8D8C0]" />
                </div>
                <div>
                  <span className="text-xs uppercase font-bold text-[#244A3B]/70 tracking-wider block">
                    Email
                  </span>
                  <a
                    href={`mailto:${BRAND_CONFIG.email}`}
                    className="text-sm font-bold text-[#244A3B] hover:underline break-all"
                  >
                    {BRAND_CONFIG.email}
                  </a>
                  <span className="text-[11px] text-[#292B28]/60 block mt-0.5">
                    General & brand inquiries
                  </span>
                </div>
              </div>

              {/* Location Card */}
              <div className="p-5 rounded-2xl bg-[#FFF9F2] border border-[#244A3B]/10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#244A3B] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#C8D8C0]" />
                </div>
                <div>
                  <span className="text-xs uppercase font-bold text-[#244A3B]/70 tracking-wider block">
                    Location
                  </span>
                  <span className="text-sm font-bold text-[#244A3B] block">
                    {BRAND_CONFIG.location}
                  </span>
                  <span className="text-[11px] text-[#292B28]/60 block mt-0.5">
                    Shipping & delivery nationwide
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="p-6 rounded-2xl bg-[#FFF9F2] border border-[#244A3B]/15 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#244A3B] block">
                Direct Contact Actions
              </span>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#244A3B] rounded-xl hover:bg-[#1a372c] active:scale-98 transition-all shadow-sm text-center"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Chat With Us on WhatsApp</span>
                </a>
                <a
                  href={BRAND_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#244A3B] bg-white border border-[#244A3B]/20 rounded-xl hover:bg-white/80 active:scale-98 transition-all text-center"
                >
                  <Instagram className="w-4 h-4 text-[#244A3B]" />
                  <span>Follow on Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Tailored WhatsApp Enquiry Builder (6 cols) */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFF9F2] border border-[#244A3B]/15 shadow-sm h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#244A3B]/10 mb-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#244A3B]">
                    Quick Inquiry Drafter
                  </span>
                  <span className="text-xs text-[#292B28]/60">
                    Opens directly in WhatsApp
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#292B28] mb-1.5">
                      Your Pet's Name & Breed (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Milo (French Bulldog) or Bella (Tabby Cat)"
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm bg-white border border-[#244A3B]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#244A3B]/30"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#292B28] mb-1.5">
                      Category of Interest
                    </label>
                    <select
                      value={petCategory}
                      onChange={(e) => setPetCategory(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm bg-white border border-[#244A3B]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#244A3B]/30"
                    >
                      <option value="All">All Categories / General Question</option>
                      <option value="The Pawfurrs Combo Package">The Pawfurrs Combo Package</option>
                      <option value="Pet Clothing">Pet Clothing</option>
                      <option value="Pet Grooming">Pet Grooming</option>
                      <option value="Pet Accessories">Pet Accessories</option>
                      <option value="Pet Toys">Pet Toys</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#292B28] mb-1.5">
                      Specific Question or Sizing Note
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. What sizes do you have in the knit sweater, and what is included in the combo box?"
                      value={messageNote}
                      onChange={(e) => setMessageNote(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm bg-white border border-[#244A3B]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#244A3B]/30 resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#244A3B]/10">
                <a
                  href={generateDynamicWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold text-white bg-[#244A3B] rounded-xl hover:bg-[#1a372c] active:scale-98 transition-all shadow-md text-center"
                >
                  <Send className="w-4 h-4 text-[#C8D8C0]" />
                  <span>Send Formatted Message via WhatsApp</span>
                </a>
                <p className="text-center text-[11px] text-[#292B28]/60 mt-2">
                  No account or payment required. Instantly opens your WhatsApp app or WhatsApp Web.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
