'use client';

import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

/**
 * Compact, dismissible WhatsApp button.
 * Icon-only (44px) so it never covers page text the way the old
 * wide pill did, and the visitor can close it for the rest of the visit.
 */
export default function FloatingWhatsApp() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-start gap-2">
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Hide WhatsApp button"
        className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow-md ring-1 ring-slate-200 transition hover:bg-white hover:text-slate-700"
      >
        <X size={12} />
      </button>
      <a
        href="https://wa.me/8801784973030"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 transition hover:scale-105 hover:bg-emerald-600"
      >
        <MessageCircle size={20} strokeWidth={2} />
      </a>
    </div>
  );
}
