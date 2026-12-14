"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaCheck } from "react-icons/fa";
import Button from "../ui/Button";
import { useAddToCartAnimation } from "../ui/AddToCartAnimationProvider";
import { SHOP_ICONS } from "./shopData";
import { useCart } from "@/context/CartContext";

const SIZES = ["XS", "S", "M", "L", "XL"];

export default function QuickViewModal({
  product,
  onClose,
  isAdded,
  onAddToBag,
}) {
  const { addToCart } = useCart();
  const addToCartAnimation = useAddToCartAnimation();
  const StarIcon = SHOP_ICONS.star;
  const CartIcon = SHOP_ICONS.cart;
  const [selectedSize, setSelectedSize] = useState("M");

  useEffect(() => {
    if (!product) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      aria-labelledby="quick-view-title"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-2xl grid-cols-1 overflow-y-auto rounded-2xl border border-[#c3c3c3] bg-white shadow-[0_24px_60px_rgba(9,27,54,0.28)] sm:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-10 flex size-8 items-center justify-center rounded-full bg-white/90 text-[16px] font-bold text-[#091b36] shadow-sm transition-colors hover:bg-[#091b36] hover:text-white"
          onClick={onClose}
          type="button"
        >
          ×
        </button>

        <div className="relative h-[260px] w-full overflow-hidden bg-[#f0f3ff] sm:h-full sm:min-h-[380px]">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, 340px"
            className="object-cover"
          />
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-[0.5px] uppercase ${product.badgeClass}`}
          >
            {product.badge}
          </span>
        </div>

        <div className="flex flex-col justify-between gap-4 p-5 sm:p-6">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2 pr-8">
              <span className="text-[12px] font-bold tracking-[0.4px] text-[#0f5c73] uppercase">
                {product.category}
              </span>
              <span className="flex items-center gap-1 text-[12px]">
                <StarIcon
                  aria-hidden="true"
                  className="size-3 shrink-0 text-[#f59e0b]"
                />
                <span className="font-bold text-[#091b36]">
                  {product.rating}
                </span>
                <span className="text-[#475569]">{product.reviews}</span>
              </span>
            </div>

            <h2
              className="text-[20px] font-bold leading-7 text-[#091b36]"
              id="quick-view-title"
            >
              {product.title}
            </h2>

            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-[22px] font-bold text-[#091b36]">
                {product.price}
              </span>
              {product.oldPrice && (
                <span className="text-[14px] text-[#475569] line-through">
                  {product.oldPrice}
                </span>
              )}
              {product.discount && (
                <span className="text-[12px] font-bold text-[#ba1a1a]">
                  {product.discount}
                </span>
              )}
            </div>

            <p className="text-[13px] leading-5 text-[#404752]">
              {product.description}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-[#e2e8f0] py-2.5 text-[12px]">
              <span className="text-[#475569]">
                Fabric:{" "}
                <strong className="font-semibold text-[#091b36]">
                  {product.fabric}
                </strong>
              </span>
              <span className="text-[#475569]">
                Status:{" "}
                <strong
                  className={`font-semibold ${
                    product.inStock ? "text-[#0f5c73]" : "text-[#ba1a1a]"
                  }`}
                >
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </strong>
              </span>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <span className="text-[12px] font-semibold text-[#091b36]">
                Select Size: {selectedSize}
              </span>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      aria-pressed={active}
                      className={`h-9 min-w-[40px] rounded-lg border px-2.5 text-[12px] font-semibold transition-colors ${
                        active
                          ? "border-[#091b36] bg-[#091b36] text-white"
                          : "border-[#c3c3c3] bg-white text-[#091b36] hover:border-[#2796b4]"
                      }`}
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      type="button"
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <Button
            className={`!h-11 !w-full !rounded-full !text-[14px] !font-semibold !text-white ${
              !product.inStock
                ? "!bg-[#475569]"
                : isAdded
                  ? "!bg-[#0c4a5d]"
                  : "!bg-[#0f5c73] hover:!bg-[#115e75]"
            }`}
            disabled={!product.inStock}
            onClick={(event) => {
              addToCart(product, { size: selectedSize, quantity: 1 });
              addToCartAnimation?.triggerAddToCartAnimation(
                event.currentTarget,
                product,
              );
              onAddToBag?.(product.id, selectedSize);
            }}
            size="md"
            variant="primary"
          >
            {isAdded ? (
              <FaCheck
                aria-hidden="true"
                className="size-3.5 shrink-0 text-white"
              />
            ) : (
              <CartIcon
                aria-hidden="true"
                className="size-3.5 shrink-0 text-white"
              />
            )}
            {!product.inStock
              ? "Currently Sold Out"
              : isAdded
                ? `Added (${selectedSize}) to Bag`
                : "Add to Bag"}
          </Button>
        </div>
      </div>
    </div>
  );
}
