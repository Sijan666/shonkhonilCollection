"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    id: "delivery-timeline",
    question: "What is the delivery timeline inside and outside Dhaka?",
    answer:
      "Ready-to-wear orders inside Dhaka Metro are delivered within 24–48 hours. Nationwide deliveries across all 64 districts outside Dhaka arrive within 3–5 business days via our insured courier partners. Bespoke bridal ensembles require 2–4 weeks for handloom weaving and finishing.",
  },
  {
    id: "cash-on-delivery",
    question: "Do you offer Cash on Delivery (COD)?",
    answer:
      "Yes. Cash on Delivery is available across Dhaka and nationwide for ready-to-wear collections. We also accept bKash, Nagad, and Visa/Mastercard. For bespoke bridal commissions, a 50% atelier booking deposit confirms your loom slot.",
  },
  {
    id: "exchange-policy",
    question: "How does your 7-Day Exchange Policy work?",
    answer:
      "Unworn, unwashed garments with original tags and luxury packaging intact may be exchanged within 7 days of delivery for a different size or silhouette. Custom-tailored and bridal pieces are eligible for complimentary atelier alterations instead of standard exchange.",
  },
  {
    id: "custom-tailoring",
    question: "How do I submit measurements for custom tailoring?",
    answer:
      "You can book a private fitting at our Road 11, Banani Atelier or request a guided WhatsApp video measurement session with our master tailors. Simply select 'Bespoke Bridal & Custom Tailoring' in the inquiry form above.",
  },
  {
    id: "gift-packaging",
    question: "Are orders shipped in signature gift packaging?",
    answer:
      "Every Shonkhonil piece arrives in our signature archival keepsake box with acid-free muslin tissue wrap and a handwritten care card—ready for bridal trousseaus and festive gifting.",
  },
];

export default function ContactFaqAccordion() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex flex-col gap-3">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            className={`overflow-hidden rounded-2xl border transition-colors ${
              isOpen
                ? "border-[#2796b4]/40 bg-white shadow-[0_8px_24px_rgba(9,27,54,0.05)]"
                : "border-[#e2e8f0] bg-white hover:border-[#cbd5e1]"
            }`}
            key={item.id}
          >
            <button
              aria-controls={`faq-panel-${item.id}`}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6"
              id={`faq-trigger-${item.id}`}
              onClick={() => toggleItem(item.id)}
              type="button"
            >
              <span className="min-w-0 break-words text-[14px] font-semibold leading-5 text-[#091b36] sm:text-[15px]">
                {item.question}
              </span>
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isOpen
                    ? "bg-[#091b36] text-[#62d4ff]"
                    : "bg-[#f1f5f9] text-[#475569]"
                }`}
              >
                <svg
                  aria-hidden="true"
                  className={`size-4 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </button>

            {isOpen && (
              <div
                aria-labelledby={`faq-trigger-${item.id}`}
                className="border-t border-[#f1f5f9] px-4 pt-3 pb-4 text-[13px] leading-6 text-[#475569] sm:px-6 sm:text-[14px]"
                id={`faq-panel-${item.id}`}
                role="region"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
