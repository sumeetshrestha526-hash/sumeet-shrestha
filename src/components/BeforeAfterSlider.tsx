import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  alt,
}) => {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 && e.pointerType === 'mouse') return;
    updateFromClientX(e.clientX);
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-xl overflow-hidden bg-zinc-900 select-none cursor-ew-resize touch-none border border-zinc-200"
      >
        {/* After Image (Full Background) */}
        <img
          src={afterSrc}
          alt={`${alt} — ${afterLabel}`}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Before Image (Clipped Left Layer) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt={`${alt} — ${beforeLabel}`}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Measured Scrim & Corner Labels */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-4 text-xs font-medium text-white/95 pointer-events-none">
          {beforeLabel}
        </div>
        <div className="absolute bottom-3 right-4 text-xs font-medium text-white/95 pointer-events-none">
          {afterLabel}
        </div>

        {/* Vertical Divider Line & Handle */}
        <div
          className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-zinc-900 shadow-lg flex items-center justify-center border border-zinc-200">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Keyboard Accessible Range Control */}
      <div className="flex items-center gap-3 text-xs text-zinc-500">
        <span className="whitespace-nowrap shrink-0">{beforeLabel}</span>
        <input
          type="range"
          min={4}
          max={96}
          value={position}
          aria-label="Compare before and after stage"
          onChange={(e) => setPosition(Number(e.target.value))}
          className="w-full accent-[#DC2626] cursor-pointer"
        />
        <span className="whitespace-nowrap shrink-0">{afterLabel}</span>
      </div>
    </div>
  );
};
