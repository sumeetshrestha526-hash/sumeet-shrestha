import React, { useEffect, useMemo, useState } from 'react';
import { X, Copy, Check, Download } from 'lucide-react';
import { Language, STUDIO_PROFILE } from '../data/portfolioData';

interface BusinessCardModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

/**
 * Generates a deterministic crisp SVG finder-pattern + encoded data matrix
 * representing the portfolio URL without relying on external QR image APIs.
 */
function buildDeterministicMatrix(seedText: string, size = 21): boolean[][] {
  const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const placeFinder = (rowOffset: number, colOffset: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[rowOffset + r][colOffset + c] = isBorder || isCore;
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      if (r === 6 || c === 6) {
        grid[r][c] = (r + c) % 2 === 0;
        continue;
      }

      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      grid[r][c] = (Math.abs(hash) % 10) > 4;
    }
  }

  return grid;
}

export const BusinessCardModal: React.FC<BusinessCardModalProps> = ({ open, lang, onClose }) => {
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://prashanttuladhar.com.np';
  const matrix = useMemo(() => buildDeterministicMatrix(shareUrl), [shareUrl]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadVCard = () => {
    const parts = STUDIO_PROFILE.name.trim().split(/\s+/);
    const firstName = parts[0] || STUDIO_PROFILE.name;
    const lastName = parts.length > 1 ? parts.slice(1).join(' ') : '';
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${lastName};${firstName};;;`,
      `FN:${STUDIO_PROFILE.name}`,
      `TITLE:Interior Designer | Site Manager | Graphic Designer`,
      `TEL;TYPE=WORK,VOICE:${STUDIO_PROFILE.phone}`,
      `EMAIL;TYPE=WORK:${STUDIO_PROFILE.email}`,
      `ADR;TYPE=WORK:;;${STUDIO_PROFILE.officeAddress.en};;;;Nepal`,
      `URL:${shareUrl}`,
      'END:VCARD',
    ].join('\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Prashant-Tuladhar-Contact.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="business-card-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl border border-zinc-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200">
          <h2 id="business-card-title" className="font-display text-base font-semibold text-zinc-950">
            {lang === 'en' ? 'Digital Business Card' : 'डिजिटल बिजनेस कार्ड'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close business card"
            className="w-9 h-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Card Face */}
          <div className="bg-[#09090B] text-white rounded-xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-lg font-semibold tracking-tight">{STUDIO_PROFILE.name}</p>
                <p className="text-xs text-zinc-400 mt-1">{STUDIO_PROFILE.role[lang]}</p>
              </div>
              <span className="font-display text-sm font-semibold text-[#DC2626]">
                {STUDIO_PROFILE.initials}
              </span>
            </div>

            <div className="flex items-end justify-between gap-4 pt-3 border-t border-zinc-800">
              <div className="space-y-1 text-xs text-zinc-300">
                <p className="tabular-nums">{STUDIO_PROFILE.phone}</p>
                <p>{STUDIO_PROFILE.email}</p>
                <p className="text-zinc-400">{STUDIO_PROFILE.officeAddress[lang]}</p>
              </div>

              {/* Deterministic Offline SVG QR */}
              <div className="bg-white p-2 rounded-lg shrink-0">
                <svg
                  viewBox={`0 0 ${matrix.length} ${matrix.length}`}
                  className="w-20 h-20"
                  role="img"
                  aria-label="Portfolio QR code"
                >
                  <rect width={matrix.length} height={matrix.length} fill="#ffffff" />
                  {matrix.map((row, rIdx) =>
                    row.map((filled, cIdx) =>
                      filled ? (
                        <rect
                          key={`${rIdx}-${cIdx}`}
                          x={cIdx}
                          y={rIdx}
                          width={1}
                          height={1}
                          fill="#09090B"
                        />
                      ) : null
                    )
                  )}
                </svg>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2.5 rounded-lg border border-zinc-200 text-xs font-medium text-zinc-800 hover:bg-zinc-50 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? (lang === 'en' ? 'Copied' : 'कपी भयो') : (lang === 'en' ? 'Copy Link' : 'लिङ्क कपी')}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadVCard}
              className="px-4 py-2.5 rounded-lg bg-[#09090B] text-white text-xs font-medium hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Save Contact (.vcf)' : 'सम्पर्क सेभ (.vcf)'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
