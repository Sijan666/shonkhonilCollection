"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/sections/ProductCard";
import { SHOP_ICONS, SHOP_PRODUCTS } from "@/components/shop/shopData";

const CATEGORY_PILLS = [
  "All New Drops",
  "Lawn Suits",
  "Bridal & Festive",
  "Silk & Muslin",
  "Luxury Pret",
];

const SORT_CHOICES = [
  "Newest First",
  "Price: Low to High",
  "Price: High to Low",
  "Top Rated",
];

export default function NewArrivalsCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("All New Drops");
  const [sortBy, setSortBy] = useState("Newest First");
  const [wishlisted, setWishlisted] = useState([]);
  const [addedItems, setAddedItems] = useState([]);

  // Prioritize New Arrivals tagged & newest in-stock designs (12 items with NEW badge)
  const newDropProducts = useMemo(() => {
    return [...SHOP_PRODUCTS]
      .filter((product) => product.inStock)
      .sort((a, b) => {
        const aTagged = a.tags?.includes("New Arrivals") ? 1 : 0;
        const bTagged = b.tags?.includes("New Arrivals") ? 1 : 0;
        if (bTagged !== aTagged) return bTagged - aTagged;
        return b.createdOrder - a.createdOrder;
      })
      .slice(0, 12)
      .map((product) => ({
        ...product,
        badge: "NEW",
        badgeClass: "bg-[#0878d1] text-white",
      }));
  }, []);

  const visibleProducts = useMemo(() => {
    const filtered =
      selectedCategory === "All New Drops"
        ? newDropProducts
        : newDropProducts.filter(
            (product) => product.category === selectedCategory
          );

    const sorted = [...filtered];
    switch (sortBy) {
      case "Price: Low to High":
        sorted.sort((a, b) => a.priceValue - b.priceValue);
        break;
      case "Price: High to Low":
        sorted.sort((a, b) => b.priceValue - a.priceValue);
        break;
      case "Top Rated":
        sorted.sort((a, b) => Number(b.rating) - Number(a.rating));
        break;
      case "Newest First":
      default:
        sorted.sort((a, b) => b.createdOrder - a.createdOrder);
        break;
    }
    return sorted;
  }, [newDropProducts, selectedCategory, sortBy]);

  const toggleWishlist = (id) => {
    setWishlisted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (id) => {
    setAddedItems((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Interactive Category Filter & Sort Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(9,27,54,0.06)] sm:p-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-[11px] font-bold tracking-[1px] text-[#2796b4] uppercase">
              Latest Releases
            </span>
            <h2
              className="break-words text-[20px] font-bold leading-snug text-[#091b36] sm:text-[26px]"
              id="new-arrivals-heading"
            >
              2026 Atelier New Arrivals
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            <p className="text-[12px] font-medium text-[#64748b] sm:text-[13px]">
              Showing{" "}
              <span className="font-bold text-[#091b36]">
                {visibleProducts.length}
              </span>{" "}
              of {newDropProducts.length} new designs
            </p>

            <label className="flex items-center gap-2">
              <span className="sr-only">Sort new arrivals</span>
              <select
                aria-label="Sort new arrivals"
                className="h-9 min-w-0 rounded-xl border border-[#cbd5e1] bg-[#fdfdfd] px-3 text-[12px] font-semibold text-[#091b36] outline-none transition-colors focus:border-[#2796b4] sm:h-10 sm:text-[13px]"
                onChange={(e) => setSortBy(e.target.value)}
                value={sortBy}
              >
                {SORT_CHOICES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div
          aria-label="Filter new arrivals by category"
          className="flex flex-wrap items-center gap-2 border-t border-[#f1f5f9] pt-3.5"
          role="group"
        >
          {CATEGORY_PILLS.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                aria-pressed={active}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors sm:py-2 ${
                  active
                    ? "bg-[#091b36] text-white shadow-[0_4px_12px_rgba(9,27,54,0.16)]"
                    : "border border-[#e2e8f0] bg-[#f8fafc] text-[#475569] hover:border-[#2796b4]/50 hover:bg-white hover:text-[#091b36]"
                }`}
                key={category}
                onClick={() => setSelectedCategory(category)}
                type="button"
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* New Arrivals Catalog Grid */}
      {visibleProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard
              icons={SHOP_ICONS}
              isAdded={addedItems.includes(product.id)}
              isWishlisted={wishlisted.includes(product.id)}
              key={product.id}
              onAddToCart={() => handleAddToCart(product.id)}
              onToggleWishlist={() => toggleWishlist(product.id)}
              product={product}
              variant="featured"
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-8 text-center">
          <p className="text-[14px] font-medium text-[#475569]">
            No new arrivals are currently listed in this category.
          </p>
        </div>
      )}
    </div>
  );
}
