"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import Container from "../ui/Container";
import inter from "../ui/inter";
import ProductCard from "./ProductCard";

const filters = [
  "All Creations",
  "New Arrivals",
  "Three-Piece",
  "Pakistani",
  "Saree",
  "Kurti",
  "Best Sellers",
  "Offers",
];

const products = [
  {
    badge: "Best Seller",
    badgeClass: "bg-[rgba(9,27,54,0.8)] text-[#f9f9ff]",
    category: "Three-Piece",
    rating: "4.9",
    reviews: "(128)",
    title: "Embroidered Premium Three-",
    price: "৳ 2,450",
    oldPrice: "৳ 2,990",
    discount: "-18%",
    image: "/images/sections/featured-1.png",
    imagePosition:
      "left-[-9.45%] top-[-7.61%] h-[146.82%] w-[109.35%]",
  },
  {
    badge: "New",
    badgeClass: "bg-[#0878d1] text-white",
    category: "Summer Lawn",
    rating: "4.8",
    reviews: "(94)",
    title: "Elegant Lawn Three-Piece",
    price: "৳ 2,200",
    image: "/images/sections/featured-2.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
  },
  {
    badge: "Trending",
    badgeClass: "bg-[#0878d1] text-white",
    category: "Pakistani",
    rating: "5.0",
    reviews: "(210)",
    title: "Graceful Pakistani Silk Suit",
    price: "৳ 1,950",
    oldPrice: "৳ 2,400",
    discount: "-19%",
    image: "/images/sections/featured-3.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
  },
  {
    badge: "Hot",
    badgeClass: "bg-[#ffdad6] text-[#93000a]",
    category: "Kurti",
    rating: "4.7",
    reviews: "(76)",
    title: "Royal Embroidered Kurti",
    price: "৳ 1,750",
    image: "/images/sections/featured-4.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
  },
  {
    badge: "Limited",
    badgeClass: "bg-[#333d4c] text-white",
    category: "Saree",
    rating: "4.9",
    reviews: "(145)",
    title: "Premium Chiffon Saree",
    price: "৳ 2,850",
    oldPrice: "৳ 3,400",
    discount: "-16%",
    image: "/images/sections/featured-5.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
  },
  {
    badge: "Restocked",
    badgeClass: "bg-[#333d4c] text-white",
    category: "Daily Wear",
    rating: "4.8",
    reviews: "(88)",
    title: "Classic Cotton Three-Piece",
    price: "৳ 1,890",
    image: "/images/sections/featured-6.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
  },
  {
    badge: "-17%",
    badgeClass: "bg-[#ba1a1a] text-white",
    category: "Festive",
    rating: "5.0",
    reviews: "(64)",
    title: "Luxury Organza Party Wear",
    price: "৳ 3,250",
    oldPrice: "৳ 3,900",
    discount: "-17%",
    image: "/images/sections/featured-7.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
  },
  {
    badge: "Popular",
    badgeClass: "bg-[#0878d1] text-white",
    category: "Traditional",
    rating: "4.9",
    reviews: "(112)",
    title: "Elegant Floral Printed Saree",
    price: "৳ 2,650",
    image: "/images/sections/featured-8.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
  },
];

const icons = {
  wishlist: "/images/sections/featured-wishlist.svg",
  star: "/images/sections/featured-star.svg",
  cart: "/images/sections/featured-cart.svg",
};

const sortOptions = [
  "Popular",
  "Price: Low to High",
  "Price: High to Low",
  "Top Rated",
];

function parsePrice(price) {
  return Number(price.replace(/[^\d]/g, "")) || 0;
}

function matchesFilter(product, filter) {
  switch (filter) {
    case "All Creations":
      return true;
    case "New Arrivals":
      return ["New", "Trending", "Limited"].includes(product.badge);
    case "Three-Piece":
      return (
        product.category === "Three-Piece" ||
        product.title.includes("Three-Piece")
      );
    case "Pakistani":
      return product.category === "Pakistani";
    case "Saree":
      return product.category === "Saree" || product.title.includes("Saree");
    case "Kurti":
      return product.category === "Kurti";
    case "Best Sellers":
      return product.badge === "Best Seller" || Number(product.rating) >= 4.9;
    case "Offers":
      return Boolean(product.discount || product.oldPrice);
    default:
      return true;
  }
}

export default function FeaturedProducts() {
  const [activeFilter, setActiveFilter] = useState("All Creations");
  const [sortBy, setSortBy] = useState("Popular");
  const [sortOpen, setSortOpen] = useState(false);
  const [wishlisted, setWishlisted] = useState([]);
  const [addedItems, setAddedItems] = useState([]);

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((p) => matchesFilter(p, activeFilter));
    if (sortBy === "Price: Low to High") {
      return [...filtered].sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    }
    if (sortBy === "Price: High to Low") {
      return [...filtered].sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }
    if (sortBy === "Top Rated") {
      return [...filtered].sort((a, b) => Number(b.rating) - Number(a.rating));
    }
    return filtered;
  }, [activeFilter, sortBy]);

  const toggleWishlist = (title) => {
    setWishlisted((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleAddToCart = (title) => {
    setAddedItems((prev) => (prev.includes(title) ? prev : [...prev, title]));
    setTimeout(() => {
      setAddedItems((prev) => prev.filter((item) => item !== title));
    }, 1500);
  };

  return (
    <>
      {/* Mobile Layout (< 768px) */}
      <section
        className="flex w-full flex-col gap-3 bg-[#f4f6f8] px-[14px] py-[24px] md:hidden"
        id="featured-products-mobile"
      >
        <div className="flex w-full flex-col gap-2">
          <div className="flex w-full items-center justify-between gap-2">
            <h2 className="text-[18px] font-bold leading-[28px] text-[#0f172a]">
              Curated Couture
            </h2>

            <div className="relative flex shrink-0 items-center gap-1">
              <span className="text-[10px] font-medium leading-[15px] text-[#64748b]">
                Sort:
              </span>
              <button
                aria-expanded={sortOpen}
                aria-haspopup="listbox"
                aria-label={`Sort products by ${sortBy}`}
                className="flex items-center gap-2 rounded-[4px] border border-[#cbd5e1] bg-white px-[9px] py-[3px] text-[10px] font-medium leading-[18px] text-[#64748b]"
                onClick={() => setSortOpen((open) => !open)}
                type="button"
              >
                {sortBy}
                <Image
                  src="/images/sections/featured-chevron.svg"
                  alt=""
                  width={7}
                  height={5}
                  className="shrink-0"
                  style={{ width: "auto", height: "auto" }}
                />
              </button>

              {sortOpen && (
                <ul
                  aria-label="Sort options"
                  className="absolute right-0 top-full z-20 mt-1 w-40 overflow-hidden rounded-lg border border-[#cbd5e1] bg-white py-1 shadow-lg"
                  role="listbox"
                >
                  {sortOptions.map((option) => (
                    <li key={option}>
                      <button
                        aria-selected={sortBy === option}
                        className={`w-full px-3 py-1.5 text-left text-[11px] transition-colors ${
                          sortBy === option
                            ? "bg-[#f0f3ff] font-semibold text-[#2796b4]"
                            : "text-[#0f172a] hover:bg-[#f8fafc]"
                        }`}
                        onClick={() => {
                          setSortBy(option);
                          setSortOpen(false);
                        }}
                        role="option"
                        type="button"
                      >
                        {option}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div
            aria-label="Product categories"
            className="flex w-full gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  aria-pressed={isActive}
                  className={`shrink-0 whitespace-nowrap rounded-full text-[11px] leading-4 transition-colors ${
                    isActive
                      ? "bg-[#2796b4] px-3 py-1 font-medium text-white shadow-[0_1px_1px_rgba(0,0,0,0.05)]"
                      : "border border-[#e2e8f0] bg-white px-[13px] py-[5px] font-normal text-[#475569]"
                  }`}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  type="button"
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-3 pb-1">
          {visibleProducts.map((product) => {
            const isWishlisted = wishlisted.includes(product.title);
            const isAdded = addedItems.includes(product.title);

            return (
              <article
                className="flex min-w-0 flex-col justify-between overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white p-px shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                key={product.title}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[11px] bg-[#f1f5f9]">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="50vw"
                    className="object-cover"
                  />
                  <span
                    className={`absolute left-2 top-2 rounded-[4px] px-2 py-[2px] text-[9px] font-bold leading-[13.5px] tracking-[0.45px] uppercase ${product.badgeClass}`}
                  >
                    {product.badge}
                  </span>
                  <button
                    aria-label={
                      isWishlisted
                        ? `Remove ${product.title} from wishlist`
                        : `Add ${product.title} to wishlist`
                    }
                    aria-pressed={isWishlisted}
                    className={`absolute right-2 top-2 flex size-7 items-center justify-center rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.1)] ${
                      isWishlisted
                        ? "bg-[#ffe4e8] ring-1 ring-[#ba1a1a]/30"
                        : "bg-white/90"
                    }`}
                    onClick={() => toggleWishlist(product.title)}
                    type="button"
                  >
                    <Image
                      src={icons.wishlist}
                      alt=""
                      width={12}
                      height={11}
                      className="shrink-0"
                      style={{ width: "auto", height: "auto" }}
                    />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-2 p-[10px]">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="min-w-0 truncate text-[10px] font-semibold leading-[15px] tracking-[0.5px] text-[#0d6970] uppercase">
                        {product.category}
                      </span>
                      <span className="flex shrink-0 items-center gap-0.5 text-[10px] font-bold leading-[15px] text-[#f59e0b]">
                        <Image
                          src={icons.star}
                          alt=""
                          width={9}
                          height={9}
                          className="shrink-0"
                          style={{ width: "auto", height: "auto" }}
                        />
                        <span>{product.rating}</span>
                        <span className="text-[#94a3b8]">{product.reviews}</span>
                      </span>
                    </div>

                    <h3 className="truncate text-[12px] font-semibold leading-4 text-[#0f172a]">
                      {product.title}
                    </h3>

                    <div className="flex flex-wrap items-baseline gap-1">
                      <span className="text-[13px] font-bold leading-4 text-[#0f172a]">
                        {product.price}
                      </span>
                      {product.oldPrice && (
                        <span className="text-[10px] leading-[14px] text-[#94a3b8] line-through">
                          {product.oldPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    className={`flex h-7 w-full items-center justify-center gap-1 rounded-full text-[11px] font-semibold text-white transition-colors ${
                      isAdded ? "bg-[#0f718c]" : "bg-[#2796b4]"
                    }`}
                    onClick={() => handleAddToCart(product.title)}
                    type="button"
                  >
                    <Image
                      src={icons.cart}
                      alt=""
                      width={10}
                      height={12}
                      className="shrink-0"
                      style={{ width: "auto", height: "auto" }}
                    />
                    {isAdded ? "Added ✓" : "Add to Cart"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <button
          className="flex w-full items-center justify-center rounded-[12px] border border-[#cbd5e1] bg-white px-px py-[11px] text-[12px] font-semibold leading-4 text-[#334155] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#f8fafc]"
          type="button"
        >
          Load More Designs (64+)
        </button>
      </section>

      {/* Tablet & Desktop Layout (>= 768px) */}
      <Container
        as="section"
        className={`${inter} hidden pt-2 !px-3 sm:!px-4 md:block lg:!px-0`}
        id="featured-products"
      >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div
            aria-label="Product categories"
            className="flex min-w-0 max-w-full gap-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  aria-pressed={isActive}
                  className={`h-10 shrink-0 rounded-full px-4 py-1 text-[14px] font-semibold leading-5 whitespace-nowrap shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors ${
                    isActive
                      ? "bg-[#2796b4] text-white"
                      : "bg-[rgba(255,255,255,0.8)] text-[#404752] hover:bg-white"
                  }`}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  type="button"
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="relative flex shrink-0 items-center gap-1 self-end text-[14px] leading-5 text-[#404752]">
            <span>Sort by:</span>
            <button
              aria-expanded={sortOpen}
              aria-haspopup="listbox"
              aria-label={`Sort products by ${sortBy}`}
              className="flex items-center gap-2 rounded-full bg-[rgba(255,255,255,0.8)] py-1 pr-3 pl-4 font-semibold text-[#091b36] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-[8px]"
              onClick={() => setSortOpen((open) => !open)}
              type="button"
            >
              {sortBy}
              <Image
                src="/images/sections/featured-chevron.svg"
                alt=""
                width={7}
                height={5}
                style={{ width: "auto", height: "auto" }}
              />
            </button>

            {sortOpen && (
              <ul
                aria-label="Sort options"
                className="absolute right-0 top-full z-20 mt-2 w-48 overflow-hidden rounded-xl border border-[#c3c3c3] bg-white py-1 shadow-lg"
                role="listbox"
              >
                {sortOptions.map((option) => (
                  <li key={option}>
                    <button
                      aria-selected={sortBy === option}
                      className={`w-full px-4 py-2 text-left text-[14px] transition-colors ${
                        sortBy === option
                          ? "bg-[#f0f3ff] font-semibold text-[#2796b4]"
                          : "text-[#091b36] hover:bg-[#f8fafc]"
                      }`}
                      onClick={() => {
                        setSortBy(option);
                        setSortOpen(false);
                      }}
                      role="option"
                      type="button"
                    >
                      {option}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard
              icons={icons}
              isAdded={addedItems.includes(product.title)}
              isWishlisted={wishlisted.includes(product.title)}
              key={product.title}
              onAddToCart={() => handleAddToCart(product.title)}
              onToggleWishlist={() => toggleWishlist(product.title)}
              product={product}
            />
          ))}
        </div>
        </div>
      </Container>
    </>
  );
}
