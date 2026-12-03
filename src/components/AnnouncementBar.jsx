import { ArrowRight, X } from 'lucide-react';
import { useState } from 'react';
import { ANNOUNCEMENT } from '../data/navigation';

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-[#050B1B] text-[#F6F5F0] text-[12px] tracking-[0.015em] border-b border-white/10">
      <div className="atelier-container py-2.5 flex items-center justify-between gap-4">
        <div className="hidden sm:block w-5" aria-hidden="true" />
        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center leading-snug mx-auto">
          <span className="text-[#EFEEE8]/95">{ANNOUNCEMENT.text}</span>
          <a
            href={ANNOUNCEMENT.href}
            className="inline-flex items-center gap-1 underline underline-offset-4 decoration-[#F6F5F0]/50 hover:decoration-[#F6F5F0] transition-colors"
          >
            <span>{ANNOUNCEMENT.linkLabel}</span>
            <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
          </a>
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="text-[#EFEEE8]/70 hover:text-white transition-colors p-0.5 shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
