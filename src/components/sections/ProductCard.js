"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaCheck } from "react-icons/fa";
import { FiShoppingBag, FiZap } from "react-icons/fi";
import WishlistHeartButton from "../ui/WishlistHeartButton";
import { useAddToCartAnimation } from "../ui/AddToCartAnimationProvider";
import { useCart } from "@/context/CartContext";

export default function ProductCard({
  product,
  icons,
  variant = "featured",
  isAdded = false,
  onAddToCart,
  onQuickView,
}) {
  const router = useRouter();
  const { addToCart } = useCart();
  const addToCartAnimation = useAddToCartAnimation();
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);
  const StarIcon = icons.star;
  const cardPadding =
    variant === "featured" ? "p-2" : "px-2 pt-2 pb-[14px]";
  const productHref = product.slug ? `/shop/${product.slug}` : "/shop";
  const showAdded = isAdded || justAdded;

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleAddToCart = (event) => {
    event.stopPropagation();
    if (product.inStock === false) {
      return;
    }

    addToCart(product);
    addToCartAnimation?.triggerAddToCartAnimation(event.currentTarget, product);
    onAddToCart?.(event);
    setJustAdded(true);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setJustAdded(false);
    }, 1600);
  };

  const handleOrderNow = (event) => {
    event.stopPropagation();
    if (product.inStock === false) {
      return;
    }

    addToCart(product);
    router.push("/checkout");
  };

  return (
    <article
      className={`group relative flex min-w-0 flex-col rounded-2xl border border-[#c3c3c3] bg-[rgba(255,255,255,0.9)] shadow-[0_10px_30px_-10px_rgba(9,27,54,0.06)] backdrop-blur-2xl ${cardPadding}`}
    >
      <div className="relative mb-2 aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#f0f3ff]">
        <Link
          aria-label={`View ${product.title}`}
          className="relative block h-full w-full"
          href={productHref}
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 359px) calc(100vw - 44px), (max-width: 1023px) 50vw, 25vw"
            className="object-cover"
          />
        </Link>
        <span
          className={`pointer-events-none absolute left-2.5 top-2.5 z-10 max-w-[calc(100%-52px)] truncate rounded-full px-2 py-0.5 text-[10px] font-bold leading-4 tracking-[0.4px] uppercase sm:px-2.5 sm:text-[11px] ${product.badgeClass}`}
        >
          {product.badge}
        </span>
        <WishlistHeartButton
          className="absolute top-2.5 right-2.5 z-10"
          product={product}
          title={product.title}
        />
      </div>

      <div className="flex w-full flex-col gap-1.5 px-0.5 sm:gap-2 sm:px-1">
        <div className="flex w-full items-center justify-between gap-1.5">
          <span
            className={`min-w-0 truncate text-[13px] font-bold leading-4 tracking-[0.3px] uppercase md:text-xs ${variant === "featured" ? "text-[#0f718c]" : "text-[#005fa8]"}`}
          >
            {product.category}
          </span>
          <span className="flex shrink-0 items-center gap-1 text-[13px] leading-4 md:text-xs">
            <StarIcon
              aria-hidden="true"
              className="size-3 shrink-0 text-[#f59e0b]"
            />
            <span className="font-bold text-[#05080f] md:text-[#091b36]">{product.rating}</span>
            <span className="text-[#05080f] md:text-[#475569]">{product.reviews}</span>
          </span>
        </div>

        <Link
          className="block w-full transition-colors hover:text-[#176b82]"
          href={productHref}
        >
          <h3 className="w-full truncate text-[15px] font-semibold leading-5 text-[#05080f] transition-colors group-hover:text-[#176b82] md:text-base md:leading-6 md:text-[#091b36]">
            {product.title}
          </h3>
        </Link>

        <div className="flex min-h-6 w-full flex-wrap items-baseline gap-x-1.5 whitespace-nowrap">
          <span className="text-base font-bold leading-6 text-[#05080f] md:text-[#091b36] sm:text-lg">
            {product.price}
          </span>
          {product.oldPrice && (
            <span className="text-[13px] leading-5 text-[#05080f] line-through md:text-sm md:text-[#475569]">
              {product.oldPrice}
            </span>
          )}
          {product.discount && (
            <span className="text-[12px] font-bold leading-4 text-[#ba1a1a] md:text-xs">
              {product.discount}
            </span>
          )}
        </div>

        <div className="flex w-full flex-col gap-1.5 sm:flex-row sm:gap-2">
          <button
            className={`inline-flex h-9 w-full min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-2.5 text-[13px] font-semibold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#091b36] sm:h-10 sm:flex-1 sm:text-[13px] ${
              product.inStock === false
                ? "cursor-not-allowed border-[#cbd5e1] bg-[#f1f5f9] text-[#475569]"
                : showAdded
                  ? "border-[#0f718c] bg-[#0f718c] text-white shadow-[0_4px_12px_rgba(15,113,140,0.28)]"
                  : "border-[#091b36] bg-white text-[#091b36] hover:bg-[#091b36]/5"
            }`}
            disabled={product.inStock === false}
            onClick={handleAddToCart}
            type="button"
          >
            {showAdded ? (
              <FaCheck
                aria-hidden="true"
                className="size-3.5 shrink-0 transition-opacity duration-300"
              />
            ) : (
              <FiShoppingBag
                aria-hidden="true"
                className="size-3.5 shrink-0 transition-opacity duration-300"
              />
            )}
            <span>{showAdded ? "Added" : "Add to Cart"}</span>
          </button>

          <button
            className={`inline-flex h-9 w-full min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 text-[13px] font-semibold whitespace-nowrap text-white shadow-[0_1px_2px_rgba(9,27,54,0.16)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#091b36] sm:h-10 sm:flex-1 sm:text-[13px] ${
              product.inStock === false
                ? "cursor-not-allowed bg-[#475569]"
                : "bg-[#091b36] hover:bg-[#0f718c]"
            }`}
            disabled={product.inStock === false}
            onClick={handleOrderNow}
            type="button"
          >
            <FiZap aria-hidden="true" className="size-3.5 shrink-0" />
            <span>
              {product.inStock === false ? "Sold Out" : "Order Now"}
            </span>
          </button>
        </div>

        {onQuickView && (
          <button
            className="h-8 w-full cursor-pointer rounded-full border border-[#c3c3c3] bg-white px-2 text-[13px] font-semibold text-[#05080f] transition-colors duration-200 hover:border-[#176b82] hover:text-[#176b82] sm:h-9 md:text-xs md:text-[#091b36]"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(e);
            }}
            type="button"
          >
            Quick View
          </button>
        )}
      </div>
    </article>
  );
}
