"use client";

import { useState } from "react";

const VOUCHERS = [
  {
    code: "SHONKHONIL30",
    benefit: "30% Off Your Order",
    terms: "Valid on ready-to-wear and custom atelier pieces",
    badge: "Seasonal Offer",
  },
  {
    code: "SHONKHONIL15",
    benefit: "15% Off First Order",
    terms: "No minimum spend • Valid on all ready-to-wear edits",
    badge: "New Patron",
  },
  {
    code: "BRIDAL20",
    benefit: "20% Off Orders Above ৳8,000",
    terms: "Applicable on Bridal, Festive & Jamdani ensembles",
    badge: "Couture Tier",
  },
  {
    code: "FREESHIPBD",
    benefit: "Complimentary Nationwide Delivery",
    terms: "Free insured courier across all 64 districts in Bangladesh",
    badge: "Privilege Perk",
  },
];

export default function PromoVoucherStrip() {
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = async (code) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      }
    } catch {
      // Fallback still surfaces confirmation state if clipboard API is restricted
    }
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode((current) => (current === code ? null : current));
    }, 2000);
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {VOUCHERS.map((voucher) => {
        const isCopied = copiedCode === voucher.code;
        return (
          <div
            className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_8px_24px_rgba(9,27,54,0.05)] transition-colors hover:border-[#2796b4]/50"
            key={voucher.code}
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#e6f7fc] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.8px] text-[#0f5b78] uppercase">
                  {voucher.badge}
                </span>
                <span className="text-[11px] font-medium text-[#64748b]">
                  Tap to copy
                </span>
              </div>

              <h3 className="break-words text-[17px] font-bold leading-snug text-[#091b36] sm:text-[18px]">
                {voucher.benefit}
              </h3>

              <p className="break-words text-[12px] leading-5 text-[#64748b]">
                {voucher.terms}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-[#2796b4]/50 bg-[#f8fafc] px-3 py-2">
              <code className="min-w-0 truncate text-[13px] font-bold tracking-[0.8px] text-[#091b36]">
                {voucher.code}
              </code>
              <button
                aria-label={`Copy voucher code ${voucher.code}`}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  isCopied
                    ? "bg-[#2796b4] text-white"
                    : "bg-[#091b36] text-white hover:bg-[#14305a]"
                }`}
                onClick={() => handleCopy(voucher.code)}
                type="button"
              >
                {isCopied ? "Copied!" : "Copy Code"}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
