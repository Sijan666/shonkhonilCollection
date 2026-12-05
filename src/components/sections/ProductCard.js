import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";

export default function ProductCard({
  product,
  icons,
  variant = "featured",
  isWishlisted = false,
  onToggleWishlist,
  isAdded = false,
  onAddToCart,
  onQuickView,
}) {
  const cardPadding =
    variant === "featured" ? "p-2" : "px-2 pt-2 pb-[14px]";
  const productHref = product.slug ? `/shop/${product.slug}` : "/shop";

  return (
    <article
      className={`group relative flex min-w-0 flex-col rounded-2xl border border-[#c3c3c3] bg-[rgba(255,255,255,0.9)] shadow-[0_10px_30px_-10px_rgba(9,27,54,0.06)] backdrop-blur-2xl ${cardPadding}`}
    >
      <div className="relative mb-2 aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#f0f3ff]">
        <Link
          aria-label={`View ${product.title}`}
          className="block h-full w-full"
          href={productHref}
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        <span
          className={`pointer-events-none absolute left-2.5 top-2.5 z-10 max-w-[calc(100%-52px)] truncate rounded-full px-2 py-0.5 text-[10px] font-bold leading-4 tracking-[0.4px] uppercase sm:px-2.5 sm:text-[11px] ${product.badgeClass}`}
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
          className={`!absolute !top-2.5 !right-2.5 !z-10 !size-8 !shrink-0 !rounded-full !p-0 shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-[12px] sm:!size-9 ${
            isWishlisted
              ? "!bg-[#ffe4e8] !text-[#ba1a1a] ring-1 ring-[#ba1a1a]/30"
              : "!bg-[rgba(255,255,255,0.9)] !text-[#091b36]"
          }`}
        >
          <Image
            src={icons.wishlist}
            alt=""
            width={15}
            height={14}
            className="shrink-0"
            style={{ width: "auto", height: "auto" }}
          />
        </Button>
      </div>

      <div className="flex w-full flex-col gap-1.5 px-0.5 sm:gap-2 sm:px-1">
        <div className="flex w-full items-center justify-between gap-1.5">
          <span
            className={`min-w-0 truncate text-[11px] font-bold leading-4 tracking-[0.3px] uppercase sm:text-xs ${variant === "featured" ? "text-[#2796b4]" : "text-[#005fa8]"}`}
          >
            {product.category}
          </span>
          <span className="flex shrink-0 items-center gap-1 text-[11px] leading-4 sm:text-xs">
            <Image
              src={icons.star}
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
          className="block w-full transition-colors hover:text-[#2796b4]"
          href={productHref}
        >
          <h3 className="w-full truncate text-sm font-semibold leading-5 text-[#091b36] transition-colors group-hover:text-[#2796b4] sm:text-base sm:leading-6">
            {product.title}
          </h3>
        </Link>

        <div className="flex min-h-6 w-full flex-wrap items-baseline gap-x-1.5 whitespace-nowrap">
          <span className="text-base font-bold leading-6 text-[#091b36] sm:text-lg">
            {product.price}
          </span>
          {product.oldPrice && (
            <span className="text-xs leading-5 text-[#717783] line-through sm:text-sm">
              {product.oldPrice}
            </span>
          )}
          {product.discount && (
            <span className="text-[11px] font-bold leading-4 text-[#ba1a1a] sm:text-xs">
              {product.discount}
            </span>
          )}
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart?.(e);
          }}
          className={`!h-9 !w-full !rounded-full !px-2 !py-1 !text-xs !font-semibold !text-white whitespace-nowrap !shadow-[0_1px_1px_rgba(0,0,0,0.05)] sm:!h-10 sm:!text-sm ${
            isAdded ? "!bg-[#0f718c]" : "!bg-[#2796b4]"
          }`}
        >
          <Image
            src={icons.cart}
            alt=""
            width={11}
            height={14}
            className="shrink-0"
            style={{ width: "auto", height: "auto" }}
          />
          {isAdded ? "Added to Cart ✓" : "Add to Cart"}
        </Button>

        {onQuickView && (
          <button
            className="h-8 w-full rounded-full border border-[#c3c3c3] bg-white px-2 text-xs font-semibold text-[#091b36] transition-colors hover:border-[#2796b4] hover:text-[#2796b4] sm:h-9"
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
