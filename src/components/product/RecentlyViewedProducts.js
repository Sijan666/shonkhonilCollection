"use client";

import { useEffect, useState } from "react";
import ProductCard from "../sections/ProductCard";
import { SHOP_ICONS, SHOP_PRODUCTS } from "../shop/shopData";

const RECENTLY_VIEWED_KEY = "shonkhonil-recently-viewed";

function readSlugs() {
  try {
    const value = window.localStorage.getItem(RECENTLY_VIEWED_KEY);
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed)
      ? parsed.filter((slug) => typeof slug === "string")
      : [];
  } catch {
    return [];
  }
}

export default function RecentlyViewedProducts({ currentSlug }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const previousSlugs = readSlugs().filter((slug) => slug !== currentSlug);
    const uniquePreviousSlugs = [...new Set(previousSlugs)].slice(0, 6);
    const catalogProducts = uniquePreviousSlugs
      .map((slug) => SHOP_PRODUCTS.find((product) => product.slug === slug))
      .filter(Boolean);

    // Recent products are read from browser storage after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProducts(catalogProducts);

    try {
      window.localStorage.setItem(
        RECENTLY_VIEWED_KEY,
        JSON.stringify([currentSlug, ...uniquePreviousSlugs].slice(0, 6)),
      );
    } catch {
      // The section remains usable when browser storage is unavailable.
    }
  }, [currentSlug]);

  if (products.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="recently-viewed-heading"
      className="flex min-w-0 flex-col gap-5"
    >
      <div>
        <span className="text-[11px] font-bold tracking-[1px] text-[#2796b4] uppercase">
          Your Atelier Journey
        </span>
        <h2
          className="mt-1 text-[22px] font-bold leading-tight text-[#091b36] sm:text-[28px]"
          id="recently-viewed-heading"
        >
          Recently Viewed
        </h2>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            icons={SHOP_ICONS}
            key={product.slug}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}
