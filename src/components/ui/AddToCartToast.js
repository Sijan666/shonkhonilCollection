"use client";

import Image from "next/image";
import Link from "next/link";
import { FaCheck, FaShoppingBag, FaTimes } from "react-icons/fa";

export default function AddToCartToast({ toast, onDismiss }) {
  return (
    <div
      aria-live="polite"
      className="fixed right-3 bottom-3 z-50 flex w-[calc(100vw-1.5rem)] max-w-[340px] items-center gap-2.5 rounded-xl border border-[#2896b4]/45 bg-[#091b36]/95 px-3.5 py-2.5 text-white shadow-[0_14px_34px_rgba(9,27,54,0.35)] backdrop-blur-xl sm:right-5 sm:bottom-5 sm:w-auto sm:min-w-[290px] sm:max-w-[360px]"
      role="status"
    >
      <div className="relative size-10 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#0f294a]">
        {toast.image ? (
          <Image
            alt={toast.title}
            className="object-cover"
            fill
            sizes="40px"
            src={toast.image}
          />
        ) : (
          <div className="flex size-full items-center justify-center text-[#62d4ff]">
            <FaShoppingBag aria-hidden="true" className="size-4" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1 text-[10px] font-semibold tracking-[0.8px] text-[#62d4ff] uppercase">
          <FaCheck aria-hidden="true" className="size-2.5 shrink-0" />
          <span>Added to Bag</span>
        </p>
        <p className="truncate text-[12.5px] font-semibold leading-4.5 text-white">
          {toast.title}
        </p>
      </div>

      <Link
        className="shrink-0 cursor-pointer rounded-full bg-[#0f5c73] px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0c4a5d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        href="/cart"
        onClick={onDismiss}
      >
        View Cart
      </Link>

      <button
        aria-label="Dismiss notification"
        className="shrink-0 cursor-pointer p-1 text-white/65 transition-colors hover:text-white"
        onClick={onDismiss}
        type="button"
      >
        <FaTimes aria-hidden="true" className="size-3" />
      </button>
    </div>
  );
}
