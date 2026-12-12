"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaCheck } from "react-icons/fa";
import { FiShoppingBag, FiZap } from "react-icons/fi";
import WishlistHeartButton from "../ui/WishlistHeartButton";
import { useAddToCartAnimation } from "../ui/AddToCartAnimationProvider";
import { SHOP_ICONS } from "./shopData";
import { useCart } from "@/context/CartContext";

export default function ProductListCard({
  product,
  isAdded = false,
  onAddToBag,
  onQuickView,
}) {
  const router = useRouter();
  const { addToCart } = useCart();
  const addToCartAnimation = useAddToCartAnimation();
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);
  const StarIcon = SHOP_ICONS.star;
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
    if (!product.inStock) {
      return;
    }

    addToCart(product);
    addToCartAnimation?.triggerAddToCartAnimation(event.currentTarget, product);
    onAddToBag?.(event);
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
    if (!product.inStock) {
      return;
    }

    addToCart(product);
    router.push("/checkout");
  };

  return (
    <article className="group flex min-w-0 flex-col gap-4 rounded-2xl border border-black/10 bg-white p-3.5 shadow-[0_10px_30px_-10px_rgba(9,27,54,0.06)] sm:flex-row sm:p-4">
      <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-xl bg-[#f0f3ff] sm:w-44 md:w-52">
        <Link
          aria-label={`View ${product.title}`}
          className="relative block h-full w-full"
          href={productHref}
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, 208px"
            className="object-cover"
          />
        </Link>
        <span
          className={`pointer-events-none absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-[11px] font-bold leading-4 tracking-[0.5px] uppercase ${product.badgeClass}`}
        >
          {product.badge}
        </span>
        <WishlistHeartButton
          className="absolute top-3 right-3 z-10"
          product={product}
          title={product.title}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 py-0.5">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] font-bold tracking-[0.3px] text-[#0f718c] uppercase md:text-[12px]">
                {product.category}
              </span>
              <span className="rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[13px] font-medium text-[#05080f] md:text-[11px] md:text-[#404752]">
                {product.fabric}
              </span>
            </div>

            <span className="flex shrink-0 items-center gap-1 text-[13px] leading-[18px] md:text-[12px]">
              <StarIcon
                aria-hidden="true"
                className="size-3 shrink-0 text-[#f59e0b]"
              />
              <span className="font-bold text-[#05080f] md:text-[#091b36]">{product.rating}</span>
              <span className="text-[#05080f] md:text-[#475569]">{product.reviews}</span>
            </span>
          </div>

          <Link
            className="block transition-colors hover:text-[#2796b4]"
            href={productHref}
          >
            <h3 className="break-words text-[18px] font-semibold leading-6 text-[#05080f] transition-colors group-hover:text-[#2796b4] md:text-[#091b36] sm:text-[20px]">
              {product.title}
            </h3>
          </Link>

          <p className="text-[14px] leading-6 text-[#05080f] md:text-[13px] md:leading-5 md:text-[#404752]">
            {product.description}
          </p>

          <div className="flex flex-wrap items-baseline gap-2 pt-1">
            <span className="text-[20px] font-bold leading-6 text-[#05080f] md:text-[#091b36]">
              {product.price}
            </span>
            {product.oldPrice && (
              <span className="text-[14px] leading-5 text-[#05080f] line-through md:text-[#475569]">
                {product.oldPrice}
              </span>
            )}
            {product.discount && (
              <span className="rounded-full bg-[#ffdad6]/60 px-2 py-0.5 text-[12px] font-bold leading-4 text-[#ba1a1a] md:text-[11px]">
                {product.discount}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 border-t border-[#e2e8f0] pt-3">
          <button
            className={`inline-flex h-10 flex-1 min-w-[132px] cursor-pointer items-center justify-center gap-1.5 rounded-full border px-4 text-[14px] font-semibold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#091b36] sm:flex-none sm:px-5 md:text-[13px] ${
              !product.inStock
                ? "cursor-not-allowed border-[#cbd5e1] bg-[#f1f5f9] text-[#475569]"
                : showAdded
                  ? "border-[#0f718c] bg-[#0f718c] text-white shadow-[0_4px_12px_rgba(15,113,140,0.28)]"
                  : "border-[#091b36] bg-white text-[#091b36] hover:bg-[#091b36]/5"
            }`}
            disabled={!product.inStock}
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
            <span>
              {!product.inStock ? "Sold Out" : showAdded ? "Added" : "Add to Cart"}
            </span>
          </button>

          <button
            className={`inline-flex h-10 flex-1 min-w-[132px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-[14px] font-semibold whitespace-nowrap text-white shadow-[0_1px_2px_rgba(9,27,54,0.16)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#091b36] sm:flex-none sm:px-5 md:text-[13px] ${
              !product.inStock
                ? "cursor-not-allowed bg-[#475569]"
                : "bg-[#091b36] hover:bg-[#0f718c]"
            }`}
            disabled={!product.inStock}
            onClick={handleOrderNow}
            type="button"
          >
            <FiZap aria-hidden="true" className="size-3.5 shrink-0" />
            <span>{!product.inStock ? "Sold Out" : "Order Now"}</span>
          </button>

          <button
            className="h-10 flex-1 min-w-[110px] cursor-pointer rounded-full border border-[#c3c3c3] bg-white px-4 text-[14px] font-semibold text-[#05080f] transition-colors duration-200 hover:border-[#2796b4] hover:text-[#2796b4] sm:flex-none sm:px-5 md:text-[13px] md:text-[#091b36]"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView?.(e);
            }}
            type="button"
          >
            Quick View
          </button>
        </div>
      </div>
    </article>
  );
}
