"use client";

import Image from "next/image";
import Link from "next/link";
import PromoCodeField from "./PromoCodeField";

function formatPrice(amount) {
  return `৳ ${Number(amount || 0).toLocaleString("en-BD")}`;
}

export default function CheckoutOrderSummary({
  appliedPromo,
  deliveryFee,
  discount,
  isBusy,
  items,
  onApplyPromo,
  onPromoInputChange,
  onRemovePromo,
  promoFeedback,
  promoInput,
  subtotal,
}) {
  const total = Math.max(0, subtotal + deliveryFee - discount);

  return (
    <aside className="min-w-0 rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-[0_12px_35px_-20px_rgba(9,27,54,0.22)] sm:p-6 lg:sticky lg:top-28">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-[1px] text-[#2796b4] uppercase">
            Your selection
          </p>
          <h2 className="mt-1 text-[18px] font-semibold text-[#091b36]">
            Order Summary
          </h2>
        </div>
        <span className="rounded-full bg-[#f0f3ff] px-2.5 py-1 text-[10px] font-semibold text-[#475569]">
          {items.reduce((sum, item) => sum + item.quantity, 0)} pieces
        </span>
      </div>

      <div className="mt-5 flex max-h-80 flex-col gap-4 overflow-y-auto pr-1">
        {items.map((item) => (
          <article className="flex min-w-0 gap-3" key={item.itemKey}>
            <div className="relative aspect-[4/5] w-[58px] shrink-0 overflow-hidden rounded-lg bg-[#f0f3ff]">
              <Image
                alt={item.title}
                className="object-cover"
                fill
                sizes="58px"
                src={item.image}
              />
            </div>
            <div className="min-w-0 flex-1 py-0.5">
              <p className="break-words text-[12px] font-semibold leading-4 text-[#091b36]">
                {item.title}
              </p>
              <p className="mt-1 text-[10px] leading-4 text-[#64748b]">
                {[item.size && `Size ${item.size}`, item.color && item.color, `Qty ${item.quantity}`]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
            <p className="shrink-0 pt-0.5 text-[11px] font-semibold text-[#091b36]">
              {formatPrice(item.price * item.quantity)}
            </p>
          </article>
        ))}
      </div>

      <PromoCodeField
        appliedCode={appliedPromo}
        message={promoFeedback}
        onApply={onApplyPromo}
        onChange={onPromoInputChange}
        onRemove={onRemovePromo}
        value={promoInput}
      />

      <div className="mt-5 flex flex-col gap-3 border-t border-[#e9eef3] pt-4 text-[12px]">
        <SummaryLine label="Subtotal" value={formatPrice(subtotal)} />
        <SummaryLine
          label="Delivery Fee"
          value={deliveryFee > 0 ? formatPrice(deliveryFee) : "Free"}
        />
        {appliedPromo && (
          <SummaryLine
            label={`Promo Discount · ${appliedPromo}`}
            value={`−${formatPrice(discount)}`}
          />
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#e9eef3] pt-4 text-[14px] font-bold text-[#091b36]">
        <span>Grand Total</span>
        <span>{formatPrice(total)}</span>
      </div>
      <p className="mt-2 text-[10px] leading-4 text-[#64748b]">
        Delivery is free on orders of ৳5,000 or more. Standard delivery is ৳120.
      </p>

      <button
        className="mt-5 min-h-12 w-full rounded-full bg-[#091b36] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2796b4] disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isBusy || items.length === 0}
        type="submit"
      >
        {isBusy ? "Placing Order…" : "Place Order"}
      </button>
      <Link
        className="mt-4 block text-center text-[11px] font-semibold text-[#1684a2] hover:underline"
        href="/cart"
      >
        Return to Shopping Bag
      </Link>
    </aside>
  );
}

function SummaryLine({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 text-[#64748b]">
      <span>{label}</span>
      <span className="text-right font-medium text-[#091b36]">{value}</span>
    </div>
  );
}
