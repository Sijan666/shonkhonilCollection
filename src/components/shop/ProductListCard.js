"use client";

import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";
import { SHOP_ICONS } from "./shopData";

export default function ProductListCard({
  product,
  isWishlisted = false,
  onToggleWishlist,
  isAdded = false,
  onAddToBag,
  onQuickView,
}) {
  const productHref = product.slug ? `/shop/${product.slug}` : "/shop";

  return (
    <article className="group flex min-w-0 flex-col gap-4 rounded-2xl border border-black/10 bg-white p-3.5 shadow-[0_10px_30px_-10px_rgba(9,27,54,0.06)] sm:flex-row sm:p-4">
      <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-xl bg-[#f0f3ff] sm:w-44 md:w-52">
        <Link
          aria-label={`View ${product.title}`}
          className="block h-full w-full"
          href={productHref}
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, 208px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        <span
          className={`pointer-events-none absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-[11px] font-bold leading-4 tracking-[0.5px] uppercase ${product.badgeClass}`}
        >
          {product.badge}
        </span>
        <Button
          aria-label={
            isWishlisted
              ? `Remove ${product.title} from wishlist`
              : `Add ${product.title} to wishlist`
          }
          aria-pressed={isWishlisted}
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist?.(e);
          }}
          className={`!absolute !top-3 !right-3 !z-10 !size-9 !rounded-full !p-0 shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-[12px] ${
            isWishlisted
              ? "!bg-[#ffe4e8] !text-[#ba1a1a] ring-1 ring-[#ba1a1a]/30"
              : "!bg-[rgba(255,255,255,0.9)] !text-[#091b36]"
          }`}
        >
          <Image
            src={SHOP_ICONS.wishlist}
            alt=""
            width={15}
            height={14}
            className="shrink-0"
            style={{ width: "auto", height: "auto" }}
          />
        </Button>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 py-0.5">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[12px] font-bold tracking-[0.3px] text-[#2796b4] uppercase">
                {product.category}
              </span>
              <span className="rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[11px] font-medium text-[#404752]">
                {product.fabric}
              </span>
            </div>

            <span className="flex shrink-0 items-center gap-1 text-[12px] leading-[18px]">
              <Image
                src={SHOP_ICONS.star}
                alt=""
                width={12}
                height={11}
                className="shrink-0"
                style={{ width: "auto", height: "auto" }}
              />
              <span className="font-bold text-[#091b36]">{product.rating}</span>
              <span className="text-[#717783]">{product.reviews}</span>
            </span>
          </div>

          <Link
            className="block transition-colors hover:text-[#2796b4]"
            href={productHref}
          >
            <h3 className="break-words text-[18px] font-semibold leading-6 text-[#091b36] transition-colors group-hover:text-[#2796b4] sm:text-[20px]">
              {product.title}
            </h3>
          </Link>

          <p className="text-[13px] leading-5 text-[#404752]">
            {product.description}
          </p>

          <div className="flex flex-wrap items-baseline gap-2 pt-1">
            <span className="text-[20px] font-bold leading-6 text-[#091b36]">
              {product.price}
            </span>
            {product.oldPrice && (
              <span className="text-[14px] leading-5 text-[#717783] line-through">
                {product.oldPrice}
              </span>
            )}
            {product.discount && (
              <span className="rounded-full bg-[#ffdad6]/60 px-2 py-0.5 text-[11px] font-bold leading-4 text-[#ba1a1a]">
                {product.discount}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 border-t border-[#e2e8f0] pt-3">
          <Button
            variant="primary"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onAddToBag?.(e);
            }}
            disabled={!product.inStock}
            className={`!h-10 !flex-1 !min-w-[136px] !rounded-full !px-4 !text-[13px] !font-semibold !text-white sm:!flex-none sm:!px-6 ${
              !product.inStock
                ? "!bg-[#94a3b8]"
                : isAdded
                  ? "!bg-[#0f718c]"
                  : "!bg-[#2796b4]"
            }`}
          >
            <Image
              src={SHOP_ICONS.cart}
              alt=""
              width={11}
              height={14}
              className="shrink-0"
              style={{ width: "auto", height: "auto" }}
            />
            {!product.inStock
              ? "Sold Out"
              : isAdded
                ? "Added to Bag ✓"
                : "Add to Bag"}
          </Button>

          <button
            className="h-10 flex-1 min-w-[110px] rounded-full border border-[#c3c3c3] bg-white px-4 text-[13px] font-semibold text-[#091b36] transition-colors hover:border-[#2796b4] hover:text-[#2796b4] sm:flex-none sm:px-5"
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
