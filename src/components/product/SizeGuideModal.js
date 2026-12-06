"use client";

import { useEffect } from "react";

const SIZE_CHART = [
  { size: "XS", bust: '34"', waist: '28"', hip: '36"', length: '40"' },
  { size: "S", bust: '36"', waist: '30"', hip: '38"', length: '41"' },
  { size: "M", bust: '38"', waist: '32"', hip: '40"', length: '42"' },
  { size: "L", bust: '40"', waist: '34"', hip: '42"', length: '43"' },
  { size: "XL", bust: '42"', waist: '36"', hip: '44"', length: '44"' },
];

export default function SizeGuideModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      aria-labelledby="size-guide-title"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#c3c3c3] bg-white p-5 shadow-[0_24px_60px_rgba(9,27,54,0.28)] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold tracking-[0.8px] text-[#2796b4] uppercase">
              Atelier Fit Standard
            </span>
            <h2
              className="mt-0.5 text-[20px] font-bold leading-7 text-[#091b36]"
              id="size-guide-title"
            >
              Shonkhonil Size Guide
            </h2>
          </div>
          <button
            aria-label="Close size guide"
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[16px] font-bold text-[#091b36] transition-colors hover:bg-[#091b36] hover:text-white"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>

        <p className="mb-4 text-[12px] leading-5 text-[#404752] sm:text-[13px]">
          Measurements below are in inches for ready-to-wear silhouettes. For
          unstitched ensembles, generous fabric yardage is included for bespoke
          tailoring.
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#e2e8f0]">
          <table className="w-full min-w-[260px] border-collapse text-left text-[12px] sm:text-[13px]">
            <thead>
              <tr className="bg-[#f8fafc] text-[#091b36]">
                <th className="px-3 py-2.5 font-bold">Size</th>
                <th className="px-3 py-2.5 font-bold">Bust</th>
                <th className="px-3 py-2.5 font-bold">Waist</th>
                <th className="px-3 py-2.5 font-bold">Hip</th>
                <th className="px-3 py-2.5 font-bold">Length</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0] text-[#404752]">
              {SIZE_CHART.map((row) => (
                <tr key={row.size} className="hover:bg-[#f8fafc]/70">
                  <td className="px-3 py-2 font-bold text-[#091b36]">
                    {row.size}
                  </td>
                  <td className="px-3 py-2">{row.bust}</td>
                  <td className="px-3 py-2">{row.waist}</td>
                  <td className="px-3 py-2">{row.hip}</td>
                  <td className="px-3 py-2">{row.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 rounded-xl bg-[#f0f3ff] p-3 text-[12px] leading-5 text-[#091b36]">
          <strong className="font-semibold">Fit Tip:</strong> Between two
          sizes? We recommend sizing up for relaxed festive comfort or
          complimentary 7-day size exchange.
        </div>
      </div>
    </div>
  );
}
