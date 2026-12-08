"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Button from "../ui/Button";
import { PRODUCT_SIZES, SHOP_ICONS } from "../shop/shopData";
import SizeGuideModal from "./SizeGuideModal";
import { useCart } from "@/context/CartContext";
import { getCurrentSession } from "../auth/authStorage";
import {
  getProductReviewSummary,
  readSavedProductReviews,
} from "./reviewStorage";

const RESTOCK_STORAGE_KEY = "shonkhonil-restock-alerts";

function parseNumericPrice(priceStr) {
  return Number(String(priceStr || "").replace(/[^\d]/g, "")) || 0;
}

export default function ProductPurchaseInfo({ product }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState(() => {
    const firstColor = product.colors?.[0];
    return typeof firstColor === "string" ? firstColor : firstColor?.name || "";
  });
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [actionNotice, setActionNotice] = useState("");
  const [reviewSummary, setReviewSummary] = useState(() => ({
    rating: Number(product.rating),
    count: Number.parseInt(String(product.reviews).replace(/[^\d]/g, ""), 10) || 0,
  }));
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    const syncReviewSummary = () => {
      const savedReviews = readSavedProductReviews(product.slug);
      setReviewSummary(getProductReviewSummary(product, savedReviews));
    };

    syncReviewSummary();
    window.addEventListener("storage", syncReviewSummary);
    window.addEventListener("shonkhonil-reviews-change", syncReviewSummary);

    return () => {
      window.removeEventListener("storage", syncReviewSummary);
      window.removeEventListener("shonkhonil-reviews-change", syncReviewSummary);
    };
  }, [product]);

  const currentPrice = parseNumericPrice(product.price);
  const oldPrice = parseNumericPrice(product.oldPrice);
  const savings = oldPrice > currentPrice ? oldPrice - currentPrice : 0;

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addToCart(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);
  };

  const handleBuyNow = () => {
    if (!product.inStock) return;
    addToCart(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    const destination = getCurrentSession()
      ? "/checkout"
      : "/login?redirect=/checkout";

    router.push(destination);
  };

  const handleRestockAlert = () => {
    const alert = {
      productId: product.id ?? product.slug,
      slug: product.slug || "",
      title: product.title,
      email: getCurrentSession()?.email || "",
      createdAt: new Date().toISOString(),
    };

    try {
      const savedAlerts = JSON.parse(
        window.localStorage.getItem(RESTOCK_STORAGE_KEY) || "[]",
      );
      const alerts = Array.isArray(savedAlerts) ? savedAlerts : [];
      const alreadySaved = alerts.some(
        (entry) =>
          entry?.slug === alert.slug &&
          String(entry?.email || "").toLowerCase() === alert.email.toLowerCase(),
      );

      if (alreadySaved) {
        setActionNotice("You’re already on the restock list for this piece.");
        return;
      }

      window.localStorage.setItem(
        RESTOCK_STORAGE_KEY,
        JSON.stringify([...alerts, alert]),
      );
      setActionNotice("We’ll keep your restock request on file for this piece.");
    } catch {
      setActionNotice("Your restock request could not be saved. Please try again.");
    }
  };

  const colorOptions = Array.isArray(product.colors) ? product.colors : [];

  return (
    <div className="flex min-w-0 flex-col gap-5">
      {/* Category & Fabric Eyebrow */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#2796b4]/12 px-3 py-1 text-[11px] font-bold tracking-[0.6px] text-[#2796b4] uppercase">
          {product.category}
        </span>
        {product.fabric && (
          <span className="rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1 text-[11px] font-semibold text-[#404752]">
            {product.fabric}
          </span>
        )}
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            product.inStock
              ? "bg-[#ecfdf5] text-[#0d6970]"
              : "bg-[#fef2f2] text-[#ba1a1a]"
          }`}
        >
          {product.inStock ? "In Stock • Ready to Ship" : "Sold Out"}
        </span>
      </div>

      {/* Title & Rating */}
      <div className="flex flex-col gap-2">
        <h1 className="break-words text-[26px] font-bold leading-[1.2] tracking-[-0.4px] text-[#091b36] sm:text-[32px] lg:text-[36px]">
          {product.title}
        </h1>

        <div className="flex flex-wrap items-center gap-2 text-[13px]">
          <div
            aria-label={`${reviewSummary.rating.toFixed(1)} out of 5 stars`}
            className="flex items-center gap-1"
          >
            {Array.from({ length: 5 }, (_, index) => (
              <span
                aria-hidden="true"
                className={
                  index < Math.round(reviewSummary.rating)
                    ? "text-[#d39b35]"
                    : "text-[#cbd5e1]"
                }
                key={index}
              >
                ★
              </span>
            ))}
          </div>
          <span className="font-bold text-[#091b36]">
            {reviewSummary.rating.toFixed(1)}
          </span>
          <span className="text-[#64748b]">
            ({reviewSummary.count}) Customer Reviews
          </span>
        </div>
      </div>

      {colorOptions.length > 0 && (
        <div className="flex flex-col gap-2.5 border-t border-[#e2e8f0] pt-4">
          <p className="text-[13px] font-semibold text-[#091b36]">
            Select Color: <span className="text-[#2796b4]">{selectedColor}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {colorOptions.map((color) => {
              const label = typeof color === "string" ? color : color.name;
              return (
                <button
                  aria-pressed={selectedColor === label}
                  className={`min-h-9 rounded-full border px-3 text-[12px] font-semibold transition-colors ${
                    selectedColor === label
                      ? "border-[#091b36] bg-[#091b36] text-white"
                      : "border-[#c3c3c3] bg-white text-[#091b36] hover:border-[#2796b4]"
                  }`}
                  key={label}
                  onClick={() => setSelectedColor(label)}
                  type="button"
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Price Block */}
      <div className="flex flex-wrap items-baseline gap-2.5 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc]/80 px-4 py-3.5">
        <span className="text-[26px] font-bold leading-none text-[#091b36] sm:text-[30px]">
          {product.price}
        </span>
        {product.oldPrice && (
          <span className="text-[15px] text-[#717783] line-through sm:text-[16px]">
            {product.oldPrice}
          </span>
        )}
        {(product.discount || savings > 0) && (
          <span className="rounded-full bg-[#ffdad6] px-2.5 py-0.5 text-[11px] font-bold text-[#93000a]">
            {product.discount ? `${product.discount} • ` : ""}
            {savings > 0 ? `Save ৳ ${savings.toLocaleString("en-IN")}` : "Limited Offer"}
          </span>
        )}
      </div>

      {/* Editorial Description */}
      <p className="text-[14px] leading-6 text-[#404752] sm:text-[15px]">
        {product.description}
      </p>

      {/* Size Selector */}
      <div className="flex flex-col gap-2.5 border-t border-[#e2e8f0] pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-semibold text-[#091b36]">
            Select Size:{" "}
            <span className="font-bold text-[#2796b4]">{selectedSize}</span>
          </span>
          <button
            className="text-[12px] font-semibold text-[#2796b4] underline underline-offset-4 transition-colors hover:text-[#091b36]"
            onClick={() => setSizeGuideOpen(true)}
            type="button"
          >
            Size Guide
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRODUCT_SIZES.map((size) => {
            const active = selectedSize === size;
            return (
              <button
                aria-pressed={active}
                className={`h-10 min-w-[46px] rounded-xl border px-3 text-[13px] font-semibold transition-all ${
                  active
                    ? "border-[#091b36] bg-[#091b36] text-white shadow-[0_6px_14px_rgba(9,27,54,0.18)]"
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

      {/* Quantity & Primary CTAs */}
      <div className="flex flex-col gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-3">
          {/* Quantity Stepper */}
          <div className="flex h-11 items-center rounded-full border border-[#c3c3c3] bg-white px-1.5">
            <button
              aria-label="Decrease quantity"
              className="flex size-8 items-center justify-center rounded-full text-[16px] font-semibold text-[#091b36] transition-colors hover:bg-[#f1f5f9] disabled:opacity-40"
              disabled={quantity <= 1 || !product.inStock}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              type="button"
            >
              −
            </button>
            <span
              aria-live="polite"
              className="min-w-[32px] text-center text-[14px] font-bold text-[#091b36]"
            >
              {quantity}
            </span>
            <button
              aria-label="Increase quantity"
              className="flex size-8 items-center justify-center rounded-full text-[16px] font-semibold text-[#091b36] transition-colors hover:bg-[#f1f5f9] disabled:opacity-40"
              disabled={quantity >= 10 || !product.inStock}
              onClick={() => setQuantity((q) => Math.min(10, q + 1))}
              type="button"
            >
              +
            </button>
          </div>

          {/* Add to Cart */}
          <Button
            className={`!h-11 !min-w-[160px] !flex-1 !rounded-full !px-6 !text-[14px] !font-semibold !text-white !shadow-[0_10px_24px_-8px_rgba(39,150,180,0.55)] ${
              !product.inStock
                ? "!bg-[#94a3b8]"
                : isAdded
                  ? "!bg-[#0f718c]"
                  : "!bg-[#2796b4] hover:!bg-[#1f809b]"
            }`}
            disabled={!product.inStock}
            onClick={handleAddToCart}
            size="md"
            variant="primary"
          >
            <Image
              src={SHOP_ICONS.cart}
              alt=""
              width={13}
              height={16}
              className="shrink-0"
              style={{ width: "auto", height: "auto" }}
            />
            {!product.inStock
              ? "Sold Out"
              : isAdded
                ? `Added (${quantity}) to Cart ✓`
                : "Add to Cart"}
          </Button>
        </div>

        {/* Secondary Buy Now */}
        <Button
          className="!h-11 !w-full !rounded-full !border-[#091b36] !bg-[#091b36] !text-[14px] !font-semibold !text-white hover:!bg-[#132c52]"
          onClick={product.inStock ? handleBuyNow : handleRestockAlert}
          size="md"
          variant="primary"
        >
          {product.inStock
            ? "Buy Now — Express Checkout"
            : "Notify When Restocked"}
        </Button>

        {actionNotice && (
          <div
            aria-live="polite"
            className="rounded-xl border border-[#2796b4]/30 bg-[#f0f9ff] px-4 py-2.5 text-[12px] font-medium text-[#091b36]"
          >
            {actionNotice}
          </div>
        )}
      </div>

      {/* Trust Highlights */}
      <div className="grid grid-cols-1 gap-2.5 border-t border-[#e2e8f0] pt-4 sm:grid-cols-3">
        <div className="flex items-center gap-2.5 rounded-xl border border-[#e2e8f0] bg-white p-3">
          <Image
            src="/images/sections/collection-purity.svg"
            alt=""
            width={18}
            height={18}
            className="size-[18px] shrink-0 object-contain"
            style={{ width: "auto", height: "auto" }}
          />
          <span className="text-[11px] font-semibold leading-4 text-[#091b36]">
            Authentic Bangladeshi Handloom
          </span>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-[#e2e8f0] bg-white p-3">
          <Image
            src="/images/sections/why-payment.svg"
            alt=""
            width={18}
            height={18}
            className="size-[18px] shrink-0 object-contain"
            style={{ width: "auto", height: "auto" }}
          />
          <span className="text-[11px] font-semibold leading-4 text-[#091b36]">
            Cash on Delivery Available
          </span>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-[#e2e8f0] bg-white p-3">
          <Image
            src="/images/sections/why-returns.svg"
            alt=""
            width={18}
            height={18}
            className="size-[18px] shrink-0 object-contain"
            style={{ width: "auto", height: "auto" }}
          />
          <span className="text-[11px] font-semibold leading-4 text-[#091b36]">
            Easy 7-Day Exchange
          </span>
        </div>
      </div>

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  );
}
