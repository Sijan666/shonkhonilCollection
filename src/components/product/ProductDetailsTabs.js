"use client";

import Image from "next/image";
import { useState } from "react";
import { SHOP_ICONS } from "../shop/shopData";

const TABS = [
  { id: "craft", label: "Description & Craftsmanship" },
  { id: "care", label: "Fabric & Care" },
  { id: "shipping", label: "Shipping & Returns" },
  { id: "reviews", label: "Customer Reviews" },
];

export default function ProductDetailsTabs({ product, details }) {
  const [activeTab, setActiveTab] = useState("craft");

  return (
    <section
      aria-labelledby="product-details-heading"
      className="rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-[0_12px_32px_-16px_rgba(9,27,54,0.1)] sm:p-6 lg:p-8"
    >
      <h2 className="sr-only" id="product-details-heading">
        Product Details and Specifications
      </h2>

      {/* Tab Bar (Horizontally scrollable on narrow 320px viewports) */}
      <div
        aria-label="Product information tabs"
        className="flex gap-2 overflow-x-auto border-b border-[#e2e8f0] pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="tablist"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              aria-selected={isActive}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[12px] font-semibold transition-colors sm:text-[13px] ${
                isActive
                  ? "bg-[#091b36] text-white shadow-sm"
                  : "bg-[#f8fafc] text-[#404752] hover:bg-[#f0f3ff] hover:text-[#091b36]"
              }`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              type="button"
            >
              {tab.label}
              {tab.id === "reviews" && (
                <span className="ml-1.5 opacity-80">{product.reviews}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="pt-5" role="tabpanel">
        {activeTab === "craft" && (
          <div className="flex flex-col gap-3">
            <p className="text-[14px] leading-6 text-[#091b36] sm:text-[15px]">
              {product.description}
            </p>
            <ul className="grid grid-cols-1 gap-2.5 pt-1 md:grid-cols-3 md:gap-4">
              {details.craftsmanship.map((point, index) => (
                <li
                  className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5 text-[13px] leading-5 text-[#404752]"
                  key={index}
                >
                  <span className="mb-1 block text-[11px] font-bold tracking-[0.6px] text-[#2796b4] uppercase">
                    Atelier Note 0{index + 1}
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "care" && (
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {details.fabricCare.map((item) => (
              <div
                className="flex flex-col gap-1 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5"
                key={item.label}
              >
                <dt className="text-[11px] font-bold tracking-[0.5px] text-[#2796b4] uppercase">
                  {item.label}
                </dt>
                <dd className="text-[13px] font-medium leading-5 text-[#091b36]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {activeTab === "shipping" && (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {details.shippingReturns.map((item) => (
              <div
                className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4"
                key={item.title}
              >
                <h3 className="text-[14px] font-bold text-[#091b36]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-5 text-[#404752]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#f8fafc] p-4">
              <div className="flex items-center gap-2.5">
                <span className="text-[28px] font-bold leading-none text-[#091b36]">
                  {product.rating}
                </span>
                <div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Image
                        key={idx}
                        src={SHOP_ICONS.star}
                        alt=""
                        width={12}
                        height={11}
                        className="shrink-0"
                        style={{ width: "auto", height: "auto" }}
                      />
                    ))}
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#64748b]">
                    Based on {product.reviews.replace(/[()]/g, "")} verified
                    patron reviews
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {details.reviews.map((review) => (
                <article
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[#e2e8f0] bg-white p-4"
                  key={review.id}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-bold text-[#091b36]">
                        {review.author}
                      </span>
                      <span className="text-[11px] text-[#64748b]">
                        {review.date}
                      </span>
                    </div>
                    <p className="text-[12px] leading-5 text-[#404752]">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#f1f5f9] pt-2 text-[11px]">
                    <span className="text-[#64748b]">{review.location}</span>
                    {review.verified && (
                      <span className="font-semibold text-[#0d6970]">
                        ✓ Verified Buyer
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
