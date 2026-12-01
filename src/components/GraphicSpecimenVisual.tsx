import React from 'react';

interface GraphicSpecimenVisualProps {
  compact?: boolean;
}

export const GraphicSpecimenVisual: React.FC<GraphicSpecimenVisualProps> = ({ compact = false }) => {
  return (
    <div
      className={`relative w-full h-full bg-[#121214] text-zinc-100 overflow-hidden select-none flex flex-col justify-between ${
        compact ? 'p-5' : 'p-7 sm:p-10'
      }`}
    >
      {/* Architectural Grid Lines */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="arch-grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#52525b" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#arch-grid)" />
      </svg>

      {/* Top Specification Row */}
      <div className="relative z-10 flex items-center justify-between border-b border-zinc-800 pb-3 text-[11px] tracking-wider text-zinc-400">
        <span>SPECIMEN 06 · WAYFINDING &amp; BRAND SYSTEM</span>
        <span className="tabular-nums text-zinc-300">SCALE 1:10</span>
      </div>

      {/* Center Signage Monolith + Typographic Specimen */}
      <div className="relative z-10 grid grid-cols-12 gap-4 my-auto py-4 items-center">
        <div className="col-span-7 space-y-2">
          <div className="text-[11px] text-zinc-400 tracking-wide">Bilingual Signage Grid</div>
          <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight">
            साँगा रिट्रीट
            <span className="block font-editorial italic font-normal text-zinc-300 text-xl sm:text-2xl mt-0.5">
              Sanga Cultural Atelier
            </span>
          </div>
          <div className="flex items-center gap-3 pt-2 text-[11px] text-zinc-400 tabular-nums">
            <span>↑ Gallery West 12m</span>
            <span aria-hidden="true">·</span>
            <span> Courtyard Level 02</span>
          </div>
        </div>

        {/* Etched Brass Monolith SVG */}
        <div className="col-span-5 flex justify-end">
          <svg
            viewBox="0 0 120 150"
            className="w-24 sm:w-32 h-auto drop-shadow-lg"
            role="img"
            aria-label="Etched brass architectural wayfinding plaque specimen"
          >
            <rect x="10" y="6" width="100" height="138" rx="4" fill="#1c1c20" stroke="#3f3f46" strokeWidth="1.2" />
            <rect x="20" y="16" width="80" height="58" rx="2" fill="#b48a4e" opacity="0.9" />
            <line x1="28" y1="30" x2="72" y2="30" stroke="#18181b" strokeWidth="2.5" />
            <line x1="28" y1="39" x2="58" y2="39" stroke="#18181b" strokeWidth="1.5" opacity="0.7" />
            <path d="M 78 52 L 90 52 M 85 47 L 90 52 L 85 57" stroke="#18181b" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="20" cy="88" r="4" fill="#DC2626" />
            <line x1="30" y1="88" x2="94" y2="88" stroke="#71717a" strokeWidth="1.5" />
            <line x1="20" y1="102" x2="86" y2="102" stroke="#52525b" strokeWidth="1.2" />
            <line x1="20" y1="112" x2="66" y2="112" stroke="#52525b" strokeWidth="1.2" />
            <text x="20" y="132" fill="#a1a1aa" fontSize="8" fontFamily="sans-serif">
              MUNTZ BRASS · 3MM
            </text>
          </svg>
        </div>
      </div>

      {/* Bottom Finish Swatches */}
      <div className="relative z-10 flex items-center justify-between border-t border-zinc-800 pt-3 text-[11px] text-zinc-400">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#b48a4e]" />
            <span>Brass</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#DC2626]" />
            <span>Cinnabar</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-zinc-700" />
            <span>Anodized Slate</span>
          </span>
        </div>
        <span className="tabular-nums">36 Nodes</span>
      </div>
    </div>
  );
};
