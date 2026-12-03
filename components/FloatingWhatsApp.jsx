'use client';

import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/8801784973030"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-3 shadow-xl shadow-emerald-500/30 transition-all hover:scale-105"
    >
      <MessageCircle size={20} strokeWidth={2} />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide">
        WhatsApp
      </span>
    </a>
  );
}
