"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/sections/ProductCard";
import { SHOP_ICONS, SHOP_PRODUCTS } from "@/components/shop/shopData";

const DEAL_FILTERS = [
  "All Deals",
  "Lawn Suits",
  "Bridal & Festive",
  "Silk & Muslin",
];

export default function DiscountedOffersGrid() {
  const [selectedFilter, setSelectedFilter] = useState("All Deals");
  const [wishlisted, setWishlisted] = useState([]);
  const [addedItems, setAddedItems] = useState([]);

  const discountedProducts = useMemo(
    () => SHOP_PRODUCTS.filter((product) => Boolean(product.oldPrice || product.discount)),
    []
  );

  const visibleProducts = useMemo(() => {
    if (selectedFilter === "All Deals") {
      return discountedProducts;
    }
    return discountedProducts.filter(
      (product) => product.category === selectedFilter
    );
  }, [discountedProducts, selectedFilter]);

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
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-bold tracking-[1px] text-[#2796b4] uppercase">
            Curated Markdowns
          </span>
          <h2
            className="break-words text-[22px] font-bold leading-snug text-[#091b36] sm:text-[28px]"
            id="discounted-deals-heading"
          >
            Seasonal Privilege Collection
          </h2>
          <p className="text-[13px] leading-5 text-[#64748b] sm:text-[14px]">
            Showing {visibleProducts.length} discounted{" "}
            {visibleProducts.length === 1 ? "piece" : "pieces"} from our Dhaka
            atelier.
          </p>
        </div>

        <div
          aria-label="Filter discounted offers by category"
          className="flex flex-wrap items-center gap-2"
          role="group"
        >
          {DEAL_FILTERS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                aria-pressed={active}
                className={`rounded-full px-3.5 py-2 text-[12px] font-semibold transition-colors ${
                  active
                    ? "bg-[#091b36] text-white shadow-[0_4px_12px_rgba(9,27,54,0.16)]"
                    : "border border-[#e2e8f0] bg-white text-[#475569] hover:border-[#2796b4]/50 hover:text-[#091b36]"
                }`}
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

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
            No seasonal offers are currently available in this category.
          </p>
        </div>
      )}
    </div>
  );
}
