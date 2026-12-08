"use client";

import { useWishlist } from "@/context/WishlistContext";

export default function WishlistHeartButton({
  product,
  title,
  className = "",
}) {
  const { isWishlisted, toggleWishlist, mounted } = useWishlist();
  const active = mounted && isWishlisted(product);

  return (
    <button
      aria-label={
        active
          ? `Remove ${title} from wishlist`
          : `Add ${title} to wishlist`
      }
      aria-pressed={active}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#091b36] sm:h-9 sm:w-9 ${
        active
          ? "border-[#091b36] bg-[#091b36] text-white shadow-[0_4px_14px_rgba(9,27,54,0.25)] ring-2 ring-[#2796b4]/30"
          : "border-[#091b36]/10 bg-white/85 text-[#091b36]/75 shadow-[0_2px_10px_rgba(9,27,54,0.08)] hover:border-[#091b36]/25 hover:bg-white hover:text-[#091b36]"
      } ${className}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product);
      }}
      type="button"
    >
      <svg
        aria-hidden="true"
        className={`size-4 shrink-0 ${
          active ? "fill-white text-white" : "fill-none text-current"
        }`}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        viewBox="0 0 24 24"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    </button>
  );
}
