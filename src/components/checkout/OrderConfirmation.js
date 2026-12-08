"use client";

import Image from "next/image";
import Link from "next/link";

const paymentLabels = {
  cod: "Cash on Delivery",
  bkash: "bKash",
  nagad: "Nagad",
  card: "Credit / Debit Card",
};

function formatPrice(amount) {
  return `৳ ${Number(amount || 0).toLocaleString("en-BD")}`;
}

export default function OrderConfirmation({ order }) {
  const expectedDelivery = order.shippingAddress.district.toLowerCase() === "dhaka"
    ? "2–3 business days"
    : "3–5 business days";

  return (
    <section className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#dce4ec] bg-white shadow-[0_20px_55px_-25px_rgba(9,27,54,0.28)]">
      <div className="bg-[#091b36] px-5 py-8 text-center text-white sm:px-8 sm:py-10">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#71d5ee]">
          <svg
            aria-hidden="true"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
        </span>
        <p className="mt-4 text-[10px] font-semibold tracking-[1.5px] text-[#71d5ee] uppercase">
          Order received
        </p>
        <h2 className="mt-2 text-[24px] font-semibold sm:text-[30px]">
          Thank you for your order
        </h2>
        <p className="mt-2 text-[12px] text-white/75">
          Order ID <span className="font-semibold text-white">{order.id}</span>
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-7 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e9eef3] pb-4">
            <h3 className="text-[15px] font-semibold text-[#091b36]">
              Ordered Pieces
            </h3>
            <span className="text-[11px] text-[#64748b]">
              Estimated arrival: {expectedDelivery}
            </span>
          </div>
          <div className="mt-4 flex flex-col gap-4">
            {order.items.map((item, index) => (
              <article className="flex min-w-0 gap-3" key={`${item.itemKey || item.id}-${index}`}>
                <div className="relative aspect-[4/5] w-[62px] shrink-0 overflow-hidden rounded-lg bg-[#f0f3ff]">
                  <Image
                    alt={item.title}
                    className="object-cover"
                    fill
                    sizes="62px"
                    src={item.image}
                  />
                </div>
                <div className="min-w-0 flex-1 py-0.5">
                  <p className="break-words text-[12px] font-semibold leading-4 text-[#091b36]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[10px] text-[#64748b]">
                    {[item.size && `Size ${item.size}`, item.color, `Qty ${item.quantity}`]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <p className="shrink-0 text-[11px] font-semibold text-[#091b36]">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </article>
            ))}
          </div>
        </div>

        <aside className="min-w-0 rounded-2xl bg-[#f8fafc] p-4">
          <h3 className="text-[13px] font-semibold text-[#091b36]">
            Delivery & Payment
          </h3>
          <p className="mt-3 break-words text-[11px] font-semibold text-[#334155]">
            {order.customer.fullName}
          </p>
          <p className="mt-1 break-all text-[10px] leading-4 text-[#64748b]">
            {order.shippingAddress.streetAddress}, {order.shippingAddress.area}, {order.shippingAddress.district}
          </p>
          <p className="mt-1 break-all text-[10px] text-[#64748b]">
            {order.customer.phone}
          </p>
          <div className="mt-4 border-t border-[#dce4ec] pt-3 text-[10px]">
            <div className="flex items-center justify-between gap-2 text-[#64748b]">
              <span>Payment</span>
              <span className="text-right font-medium text-[#091b36]">
                {paymentLabels[order.paymentMethod]}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 font-semibold text-[#091b36]">
              <span>Order Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        </aside>
      </div>

      <div className="flex flex-col gap-3 border-t border-[#e9eef3] p-5 sm:flex-row sm:justify-end sm:px-8">
        <button
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#cbd5e1] px-6 text-[12px] font-semibold text-[#334155] transition-colors hover:border-[#091b36] hover:text-[#091b36] print:hidden"
          onClick={() => window.print()}
          type="button"
        >
          Print Invoice
        </button>
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#091b36] px-6 text-[12px] font-semibold text-white transition-colors hover:bg-[#2796b4]"
          href="/profile"
        >
          View Order in Profile
        </Link>
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#cbd5e1] px-6 text-[12px] font-semibold text-[#334155] transition-colors hover:border-[#091b36] hover:text-[#091b36]"
          href="/shop"
        >
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}
