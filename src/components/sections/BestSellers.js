"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Container from "../ui/Container";
import inter from "../ui/inter";
import ProductCard from "./ProductCard";

const products = [
  {
    slug: "velvet-zari-party-ensemble",
    badge: "★ 5.0 Rated",
    badgeClass: "bg-[#005fa8] text-white",
    category: "Velvet Edit",
    rating: "5.0",
    reviews: "(340)",
    title: "Velvet Zari Party Wear",
    price: "৳ 3,850",
    oldPrice: "৳ 4,500",
    image: "/images/sections/bestseller-1.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
  },
  {
    slug: "pastel-chikankari-kurti",
    badge: "Top Choice",
    badgeClass: "bg-[#5d4dbd] text-white",
    category: "Chikankari",
    rating: "4.9",
    reviews: "(185)",
    title: "Pastel Chikankari Kurti",
    price: "৳ 1,650",
    image: "/images/sections/bestseller-2.png",
    imagePosition: "left-[-72.34%] top-0 h-full w-[244.68%]",
  },
  {
    slug: "digital-print-lawn-3-piece",
    badge: "Fast Selling",
    badgeClass: "bg-[#006581] text-white",
    category: "Summer Lawn",
    rating: "4.8",
    reviews: "(215)",
    title: "Digital Print Lawn 3-Piece",
    price: "৳ 2,150",
    oldPrice: "৳ 2,600",
    image: "/images/sections/bestseller-3.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
  },
  {
    slug: "banarasi-georgette-saree",
    badge: "Heirloom",
    badgeClass: "bg-[#091b36] text-white",
    category: "Heritage Saree",
    rating: "4.9",
    reviews: "(190)",
    title: "Banarasi Georgette Saree",
    price: "৳ 3,450",
    oldPrice: "৳ 4,200",
    image: "/images/sections/bestseller-4.png",
    imagePosition: "left-[-69.35%] top-0 h-full w-[238.69%]",
  },
];

const icons = {
  wishlist: "/images/sections/bestseller-wishlist.svg",
  star: "/images/sections/bestseller-star.svg",
  cart: "/images/sections/bestseller-cart.svg",
};

export default function BestSellers() {
  const [wishlisted, setWishlisted] = useState([]);
  const [addedItems, setAddedItems] = useState([]);

  const toggleWishlist = (title) => {
    setWishlisted((current) =>
      current.includes(title)
        ? current.filter((item) => item !== title)
        : [...current, title]
    );
  };

  const handleAddToCart = (title) => {
    setAddedItems((current) =>
      current.includes(title) ? current : [...current, title]
    );
  };

  return (
    <>
      {/* Mobile Layout (< 768px) */}
      <section
        className="flex w-full flex-col gap-4 bg-[#f8fafc] px-[14px] py-[24px] md:hidden"
        id="bestsellers-mobile"
      >
        <div className="flex w-full items-end justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-[18px] font-bold leading-[28px] text-[#0f172a]">
              Customer Favourites
            </h2>
            <p className="text-[11px] leading-[16.5px] text-[#64748b]">
              Our most coveted silhouettes, celebrated across Bangladesh.
            </p>
          </div>
          <Link
            className="shrink-0 whitespace-nowrap text-[12px] font-semibold leading-4 text-[#0d6970]"
            href="#bestsellers"
          >
            View All →
          </Link>
        </div>

        <div className="grid w-full grid-cols-1 gap-3 min-[360px]:grid-cols-2">
          {products.map((product) => (
            <ProductCard
              icons={icons}
              isAdded={addedItems.includes(product.title)}
              isWishlisted={wishlisted.includes(product.title)}
              key={product.title}
              onAddToCart={() => handleAddToCart(product.title)}
              onToggleWishlist={() => toggleWishlist(product.title)}
              product={product}
              variant="bestseller"
            />
          ))}
        </div>
      </section>

      {/* Tablet & Desktop Layout (>= 768px) */}
      <Container
        as="section"
        className={`${inter} hidden pt-2 !px-3 sm:!px-4 md:block lg:!px-0`}
        id="bestsellers"
      >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h2 className="pt-0.5 text-[clamp(28px,3.3vw,40px)] font-semibold leading-[1.2] text-[#091b36]">
              Customer Favourites
            </h2>
            <p className="text-[16px] leading-6 text-[#404752]">
              Our most coveted silhouettes, celebrated by fashion connoisseurs
              across the nation.
            </p>
          </div>
          <Link
            className="flex shrink-0 items-center gap-1 self-end whitespace-nowrap text-[14px] font-bold leading-5 text-[#2796b4] sm:self-auto"
            href="#bestsellers"
          >
            View All Bestsellers
            <Image
              src="/images/sections/bestseller-arrow.svg"
              alt=""
              width={11}
              height={11}
              style={{ width: "auto", height: "auto" }}
            />
          </Link>
        </div>

        <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              icons={icons}
              isAdded={addedItems.includes(product.title)}
              isWishlisted={wishlisted.includes(product.title)}
              key={product.title}
              onAddToCart={() => handleAddToCart(product.title)}
              onToggleWishlist={() => toggleWishlist(product.title)}
              product={product}
              variant="bestseller"
            />
          ))}
        </div>
      </div>
    </Container>
    </>
  );
}
