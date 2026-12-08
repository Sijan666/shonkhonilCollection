"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Container from "@/components/ui/Container";
import PageBanner from "@/components/ui/PageBanner";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

function formatPrice(amount) {
  return `৳ ${Number(amount || 0).toLocaleString("en-BD")}`;
}

export default function WishlistPage() {
  const {
    items,
    mounted,
    removeFromWishlist,
    clearWishlist,
    wishlistCount,
  } = useWishlist();
  const { addToCart } = useCart();
  const [notice, setNotice] = useState("");

  function moveAllToBag() {
    items.forEach((item) => addToCart(item));
    setNotice("Saved pieces have been added to your shopping bag.");
  }

  function moveToBag(item) {
    addToCart(item);
    setNotice(`${item.title} has been added to your shopping bag.`);
  }

  return (
    <main className="min-h-screen overflow-x-clip bg-[#f8fafc] pb-14">
      <PageBanner
        currentPage="Wishlist"
        eyebrow="SAVED PIECES"
        subtitle="Keep the pieces you love close at hand."
        title="My Wishlist"
      />

      <Container className="py-10 md:py-14">
        {!mounted ? (
          <div
            aria-hidden="true"
            className="min-h-72 rounded-2xl bg-white"
          />
        ) : items.length === 0 ? (
          <EmptyWishlist />
        ) : (
          <>
            <div className="mb-6 flex flex-col gap-4 border-b border-[#dce4ec] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[1px] text-[#2796b4] uppercase">
                  Your collection
                </p>
                <h2 className="mt-1 text-[22px] font-semibold text-[#091b36] sm:text-[26px]">
                  {wishlistCount} {wishlistCount === 1 ? "saved piece" : "saved pieces"}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#091b36] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[#2796b4]"
                  onClick={moveAllToBag}
                  type="button"
                >
                  Move All to Bag
                </button>
                <button
                  className="min-h-10 rounded-full border border-[#cbd5e1] px-4 text-[12px] font-semibold text-[#475569] transition-colors hover:border-[#091b36] hover:text-[#091b36]"
                  onClick={clearWishlist}
                  type="button"
                >
                  Clear Wishlist
                </button>
              </div>
            </div>

            {notice && (
              <p
                aria-live="polite"
                className="mb-5 rounded-xl border border-[#b7e3d1] bg-[#effaf5] px-4 py-3 text-[12px] font-medium text-[#176447]"
              >
                {notice}
              </p>
            )}

            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((item) => (
                <article
                  className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-[0_10px_30px_-18px_rgba(9,27,54,0.25)]"
                  key={item.key}
                >
                  <Link
                    aria-label={`View ${item.title}`}
                    className="relative block aspect-[4/5] overflow-hidden bg-[#f0f3ff]"
                    href={item.slug ? `/shop/${item.slug}` : "/shop"}
                  >
                    <Image
                      alt={item.title}
                      className="object-cover"
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                      src={item.image}
                    />
                    {item.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#091b36]/90 px-3 py-1 text-[10px] font-semibold text-white">
                        {item.badge}
                      </span>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col p-4">
                    {item.category && (
                      <p className="text-[10px] font-semibold tracking-[0.8px] text-[#2796b4] uppercase">
                        {item.category}
                      </p>
                    )}
                    <Link
                      className="mt-1 break-words text-[15px] font-semibold leading-5 text-[#091b36] transition-colors hover:text-[#2796b4]"
                      href={item.slug ? `/shop/${item.slug}` : "/shop"}
                    >
                      {item.title}
                    </Link>
                    <p className="mt-3 text-[15px] font-bold text-[#091b36]">
                      {formatPrice(item.price)}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-2 pt-4">
                      <button
                        className="min-h-10 flex-1 rounded-full bg-[#091b36] px-3 text-[11px] font-semibold text-white transition-colors hover:bg-[#2796b4]"
                        onClick={() => moveToBag(item)}
                        type="button"
                      >
                        Move to Bag
                      </button>
                      <button
                        aria-label={`Remove ${item.title} from wishlist`}
                        className="min-h-10 rounded-full border border-[#d7dee8] px-3 text-[11px] font-semibold text-[#475569] transition-colors hover:border-[#a13e3e] hover:text-[#a13e3e]"
                        onClick={() => removeFromWishlist(item.key)}
                        type="button"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </Container>
    </main>
  );
}

function EmptyWishlist() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-[#e2e8f0] bg-white px-5 py-12 text-center shadow-[0_12px_35px_-20px_rgba(9,27,54,0.22)] sm:py-16">
      <span className="flex size-14 items-center justify-center rounded-full bg-[#eff8fb] text-[#2796b4]">
        <svg
          aria-hidden="true"
          className="size-7"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      </span>
      <h2 className="mt-4 text-[20px] font-semibold text-[#091b36]">
        Your wishlist is currently empty
      </h2>
      <p className="mt-2 max-w-sm text-[13px] leading-5 text-[#64748b]">
        Save the pieces that speak to you and return to them whenever you like.
      </p>
      <Link
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#091b36] px-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#2796b4]"
        href="/shop"
      >
        Explore the Collection
      </Link>
    </section>
  );
}
