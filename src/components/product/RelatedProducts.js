"use client";

import Link from "next/link";
import { useState } from "react";
import ProductCard from "../sections/ProductCard";
import { SHOP_ICONS } from "../shop/shopData";

export default function RelatedProducts({ products }) {
  const [wishlisted, setWishlisted] = useState([]);
  const [addedItems, setAddedItems] = useState([]);

  const toggleWishlist = (id) => {
    setWishlisted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (id) => {
    setAddedItems((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setTimeout(() => {
      setAddedItems((prev) => prev.filter((item) => item !== id));
    }, 1500);
  };

  if (!products?.length) return null;

  return (
    <section aria-labelledby="related-products-heading" className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold tracking-[1px] text-[#2796b4] uppercase">
            Curated Pairings
          </span>
          <h2
            className="mt-1 text-[22px] font-bold leading-tight text-[#091b36] sm:text-[28px]"
            id="related-products-heading"
          >
            You May Also Like
          </h2>
        </div>

        <Link
          className="text-[13px] font-bold text-[#2796b4] transition-colors hover:text-[#091b36]"
          href="/shop"
        >
          View All Collections →
        </Link>
      </div>

      <div className="grid auto-rows-fr grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            icons={SHOP_ICONS}
            isAdded={addedItems.includes(product.id)}
            isWishlisted={wishlisted.includes(product.id)}
            key={product.id}
            onAddToCart={() => handleAddToCart(product.id)}
            onToggleWishlist={() => toggleWishlist(product.id)}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}
