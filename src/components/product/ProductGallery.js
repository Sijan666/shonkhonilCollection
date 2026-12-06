"use client";

import Image from "next/image";
import { useState } from "react";
import WishlistHeartButton from "../ui/WishlistHeartButton";

export default function ProductGallery({
  product,
  gallery,
  isWishlisted,
  onToggleWishlist,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = gallery[activeIndex] || product.image;

  return (
    <div className="flex min-w-0 flex-col gap-3 sm:gap-4 lg:flex-row-reverse">
      {/* Main High-Res 4:5 Showcase */}
      <div className="relative aspect-[4/5] w-full flex-1 overflow-hidden rounded-2xl border border-[#e2e8f0] bg-[#f0f3ff] shadow-[0_16px_40px_-14px_rgba(9,27,54,0.12)]">
        <Image
          src={activeImage}
          alt={`${product.title} — view ${activeIndex + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="object-cover transition-opacity duration-300"
        />

        {product.badge && (
          <span
            className={`pointer-events-none absolute left-3 top-3 z-10 max-w-[calc(100%-64px)] truncate rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.5px] uppercase shadow-sm ${product.badgeClass}`}
          >
            {product.badge}
          </span>
        )}

        <WishlistHeartButton
          className="absolute top-3 right-3 z-10"
          isWishlisted={isWishlisted}
          onClick={onToggleWishlist}
          title={product.title}
        />

        {!product.inStock && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-[#091b36]/80 px-4 py-2 text-center text-[12px] font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
            Currently Sold Out
          </div>
        )}
      </div>

      {/* Clickable Thumbnail Strip */}
      <div
        aria-label="Product image thumbnails"
        className="grid grid-cols-4 gap-2.5 lg:flex lg:w-20 lg:shrink-0 lg:flex-col lg:gap-3"
      >
        {gallery.map((imgSrc, index) => {
          const isSelected = activeIndex === index;
          return (
            <button
              aria-label={`View image ${index + 1} of ${product.title}`}
              aria-pressed={isSelected}
              className={`relative aspect-[4/5] w-full overflow-hidden rounded-xl border bg-[#f0f3ff] transition-all ${
                isSelected
                  ? "border-[#2796b4] ring-2 ring-[#2796b4]/35"
                  : "border-[#e2e8f0] opacity-75 hover:border-[#94a3b8] hover:opacity-100"
              }`}
              key={`${imgSrc}-${index}`}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              <Image
                src={imgSrc}
                alt={`${product.title} thumbnail ${index + 1}`}
                fill
                sizes="(max-width: 1024px) 22vw, 80px"
                className="object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
