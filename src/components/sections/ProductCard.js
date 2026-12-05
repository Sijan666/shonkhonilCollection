import Image from "next/image";
import Button from "../ui/Button";

export default function ProductCard({
  product,
  icons,
  variant = "featured",
  isWishlisted = false,
  onToggleWishlist,
  isAdded = false,
  onAddToCart,
}) {
  const cardPadding =
    variant === "featured" ? "p-2" : "px-2 pt-2 pb-[14px]";

  return (
    <article
      className={`relative flex min-w-0 flex-col rounded-2xl border border-[#c3c3c3] bg-[rgba(255,255,255,0.9)] shadow-[0_10px_30px_-10px_rgba(9,27,54,0.06)] backdrop-blur-2xl ${cardPadding}`}
    >
      <div className="relative mb-2 h-[240px] w-full overflow-hidden rounded-xl bg-[#f0f3ff] sm:h-[300px] lg:h-[357.33px]">
        <Image
          src={product.image}
          alt={product.title}
          width={512}
          height={512}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={`absolute max-w-none ${product.imagePosition}`}
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-2 py-1 text-[11.2px] font-bold leading-[16.8px] tracking-[0.56px] uppercase ${product.badgeClass}`}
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
          onClick={onToggleWishlist}
          className={`!absolute !top-3 !right-3 !size-9 !rounded-full !p-0 shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-[12px] ${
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

      <div className="flex w-full flex-col gap-2 px-1">
        <div className="flex w-full items-center justify-between gap-2">
          <span
            className={`min-w-0 truncate text-[12px] font-bold leading-4 tracking-[0.3px] uppercase ${variant === "featured" ? "text-[#2796b4]" : "text-[#005fa8]"}`}
          >
            {product.category}
          </span>
          <span className="flex shrink-0 items-center gap-1 text-[12px] leading-[18px]">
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

        <h3 className="w-full truncate text-[18px] font-semibold leading-6 text-[#091b36]">
          {product.title}
        </h3>

        <div className="flex min-h-6 w-full flex-wrap items-baseline gap-x-1 whitespace-nowrap">
          <span className="text-[20px] font-bold leading-6 text-[#091b36]">
            {product.price}
          </span>
          {product.oldPrice && (
            <span className="text-[14px] leading-5 text-[#717783] line-through">
              {product.oldPrice}
            </span>
          )}
          {product.discount && (
            <span className="text-[12px] font-bold leading-4 text-[#ba1a1a]">
              {product.discount}
            </span>
          )}
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={onAddToCart}
          className={`!h-10 !w-full !rounded-full !px-0 !py-1 !text-[14px] !font-semibold !text-white !shadow-[0_1px_1px_rgba(0,0,0,0.05)] ${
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
      </div>
    </article>
  );
}
