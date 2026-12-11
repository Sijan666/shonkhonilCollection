"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiCheck, FiCopy, FiDownload } from "react-icons/fi";
import { downloadInvoicePdf } from "@/utils/downloadInvoicePdf";

const paymentLabels = {
  cod: "Cash on Delivery",
  bkash: "bKash",
  nagad: "Nagad",
  card: "Credit / Debit Card",
};

function formatPrice(amount) {
  return `৳ ${Number(amount || 0).toLocaleString("en-BD")}`;
}

function formatOrderDateTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "Just now";
  }

  return new Intl.DateTimeFormat("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function OrderConfirmation({ order }) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const expectedDelivery =
    order.shippingAddress?.district?.toLowerCase() === "dhaka"
      ? "2–3 business days"
      : "3–5 business days";
  const customerName = order.customer?.fullName || order.customerName || "";
  const customerPhone = order.customer?.phone || order.customerPhone || "";
  const customerEmail = order.customer?.email || order.customerEmail || "";
  const orderItems = Array.isArray(order.items) ? order.items : [];
  const computedSubtotal =
    order.subtotal ??
    orderItems.reduce(
      (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
      0,
    );
  const deliveryFee = Number(order.deliveryFee || 0);
  const discount = Number(order.discount || 0);

  const handleCopyOrderId = async () => {
    try {
      await navigator.clipboard.writeText(order.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  const handleDownloadInvoice = () => {
    setDownloading(true);
    try {
      downloadInvoicePdf(order);
    } finally {
      setTimeout(() => setDownloading(false), 1200);
    }
  };

  return (
    <section
      className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#dce4ec] bg-white shadow-[0_20px_55px_-25px_rgba(9,27,54,0.28)]"
      id="printable-invoice"
    >
      {/* Luxury Brand & Invoice Header */}
      <div className="bg-[#091b36] px-5 py-7 text-white sm:px-8 sm:py-8">
        <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
          <div className="flex flex-col items-center sm:items-start">
            <span className="no-print mb-3 flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#71d5ee] print:hidden">
              <FiCheck aria-hidden="true" className="size-5" />
            </span>
            <p className="text-[11px] font-semibold tracking-[1.5px] text-[#71d5ee] uppercase">
              Official Atelier Invoice
            </p>
            <h2 className="mt-1 text-[24px] font-bold tracking-[-0.4px] text-white sm:text-[28px]">
              Shonkhonil
            </h2>
            <p className="mt-1 text-[13px] leading-5 text-[#e2e8f0] md:text-[12px]">
              Road 11, Banani, Dhaka-1213, Bangladesh
            </p>
            <p className="text-[13px] leading-5 text-[#cbd5e1] md:text-[12px]">
              +880 1700-000000 · concierge@shonkhonil.com
            </p>
          </div>

          <div className="mt-5 flex flex-col items-center gap-1.5 sm:mt-0 sm:items-end sm:text-right">
            <div className="flex flex-wrap items-center justify-center gap-2 text-[14px] text-[#e2e8f0] sm:justify-end">
              <span>
                Invoice ID:{" "}
                <span className="font-bold text-white">{order.id}</span>
              </span>
              <button
                aria-label="Copy Order ID"
                className="no-print inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[12px] font-medium text-white transition-colors hover:bg-white/20 print:hidden"
                onClick={handleCopyOrderId}
                type="button"
              >
                {copied ? (
                  <>
                    <FiCheck
                      aria-hidden="true"
                      className="size-3.5 text-[#2dd4bf]"
                    />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <FiCopy aria-hidden="true" className="size-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-[13px] text-[#cbd5e1] md:text-[12px]">
              Date: {formatOrderDateTime(order.createdAt)}
            </p>
            <span className="mt-1 inline-flex rounded-full border border-[#71d5ee]/40 bg-white/10 px-3 py-0.5 text-[12px] font-semibold text-[#71d5ee]">
              Status: {order.status || "Confirmed"}
            </span>
          </div>
        </div>
      </div>

      {/* Customer & Delivery Metadata */}
      <div className="grid grid-cols-1 gap-4 border-b border-[#e9eef3] bg-[#f8fafc] px-5 py-5 sm:grid-cols-2 sm:px-8 print:grid-cols-2">
        <div className="min-w-0">
          <p className="text-[12px] font-bold tracking-[0.8px] text-[#2796b4] uppercase md:text-[11px]">
            Billed &amp; Delivered To
          </p>
          <p className="mt-1.5 break-words text-[15px] font-semibold text-[#05080f] md:text-[14px] md:text-[#091b36]">
            {customerName}
          </p>
          <p className="mt-1 break-all text-[14px] text-[#05080f] md:text-[13px] md:text-[#334155]">
            {customerPhone}
          </p>
          {customerEmail && (
            <p className="mt-0.5 break-all text-[14px] text-[#05080f] md:text-[13px] md:text-[#475569]">
              {customerEmail}
            </p>
          )}
          <p className="mt-1.5 break-words text-[14px] leading-5 text-[#05080f] md:text-[13px] md:text-[#475569]">
            {order.shippingAddress?.streetAddress},{" "}
            {order.shippingAddress?.area}, {order.shippingAddress?.district}
          </p>
          {order.shippingAddress?.deliveryNote && (
            <p className="mt-1 break-words text-[13px] text-[#05080f] italic md:text-[12px] md:text-[#64748b]">
              Note: {order.shippingAddress.deliveryNote}
            </p>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-1.5 sm:items-end sm:text-right print:items-end print:text-right">
          <p className="text-[12px] font-bold tracking-[0.8px] text-[#2796b4] uppercase md:text-[11px]">
            Payment &amp; Dispatch
          </p>
          <p className="mt-1 text-[14px] text-[#05080f] md:text-[13px] md:text-[#334155]">
            Method:{" "}
            <span className="font-semibold text-[#05080f] md:text-[#091b36]">
              {paymentLabels[order.paymentMethod] || order.paymentMethod}
            </span>
          </p>
          <p className="text-[14px] text-[#05080f] md:text-[13px] md:text-[#334155]">
            Estimated Arrival:{" "}
            <span className="font-semibold text-[#05080f] md:text-[#091b36]">
              {expectedDelivery}
            </span>
          </p>
          {order.promoCode && (
            <p className="text-[13px] font-medium text-[#0d6970]">
              Promo Applied: {order.promoCode}
            </p>
          )}
        </div>
      </div>

      {/* Itemized Order Table */}
      <div className="px-5 py-6 sm:px-8">
        <h3 className="text-[15px] font-semibold text-[#05080f] md:text-[#091b36]">
          Itemized Order Summary
        </h3>

        {/* Mobile Card Rows (< 640px, hidden on print) */}
        <div className="mt-4 flex flex-col gap-3 sm:hidden print:hidden">
          {orderItems.map((item, index) => (
            <article
              className="flex min-w-0 items-start justify-between gap-3 rounded-xl border border-[#e2e8f0] p-3"
              key={`${item.itemKey || item.id}-${index}`}
            >
              <div className="flex min-w-0 gap-3">
                {item.image && (
                  <div className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden rounded-lg bg-[#f0f3ff]">
                    <Image
                      alt={item.title}
                      className="object-cover"
                      fill
                      sizes="56px"
                      src={item.image}
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="break-words text-[14px] font-semibold leading-5 text-[#05080f]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#05080f]">
                    {[item.size && `Size ${item.size}`, item.color]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <p className="mt-1 text-[13px] text-[#05080f]">
                    {formatPrice(item.price)} × {item.quantity}
                  </p>
                </div>
              </div>
              <p className="shrink-0 text-[14px] font-bold text-[#05080f]">
                {formatPrice(Number(item.price || 0) * Number(item.quantity || 1))}
              </p>
            </article>
          ))}
        </div>

        {/* Desktop & Print Official Table */}
        <div className="mt-4 hidden overflow-x-auto sm:block print:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#cbd5e1] text-[12px] font-bold tracking-[0.5px] text-[#475569] uppercase">
                <th className="py-2.5 pr-4">Item</th>
                <th className="px-3 py-2.5">Variant</th>
                <th className="px-3 py-2.5 text-center">Qty</th>
                <th className="px-3 py-2.5 text-right">Unit Price</th>
                <th className="py-2.5 pl-3 text-right">Line Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e9eef3] text-[13px] text-[#05080f]">
              {orderItems.map((item, index) => (
                <tr key={`${item.itemKey || item.id}-${index}`}>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      {item.image && (
                        <div className="no-print relative aspect-[4/5] w-11 shrink-0 overflow-hidden rounded-md bg-[#f0f3ff] print:hidden">
                          <Image
                            alt={item.title}
                            className="object-cover"
                            fill
                            sizes="44px"
                            src={item.image}
                          />
                        </div>
                      )}
                      <span className="font-semibold text-[#091b36]">
                        {item.title}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-[#475569]">
                    {[item.size && `Size ${item.size}`, item.color]
                      .filter(Boolean)
                      .join(" · ") || "Standard"}
                  </td>
                  <td className="px-3 py-3 text-center font-medium">
                    {item.quantity}
                  </td>
                  <td className="px-3 py-3 text-right whitespace-nowrap">
                    {formatPrice(item.price)}
                  </td>
                  <td className="py-3 pl-3 text-right font-semibold whitespace-nowrap text-[#091b36]">
                    {formatPrice(
                      Number(item.price || 0) * Number(item.quantity || 1),
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Financial Summary */}
        <div className="mt-6 flex justify-end border-t border-[#e9eef3] pt-5">
          <div className="w-full max-w-xs space-y-2 text-[14px] md:text-[13px]">
            <div className="flex items-center justify-between gap-4 text-[#05080f] md:text-[#475569]">
              <span>Subtotal</span>
              <span className="font-medium text-[#05080f] md:text-[#091b36]">
                {formatPrice(computedSubtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 text-[#05080f] md:text-[#475569]">
              <span>Delivery Charge</span>
              <span className="font-medium text-[#05080f] md:text-[#091b36]">
                {deliveryFee > 0 ? formatPrice(deliveryFee) : "Complimentary"}
              </span>
            </div>
            {discount > 0 && (
              <div className="flex items-center justify-between gap-4 text-[#0d6970]">
                <span>
                  Promo Discount{order.promoCode ? ` (${order.promoCode})` : ""}
                </span>
                <span className="font-semibold">−{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex items-center justify-between gap-4 border-t border-[#cbd5e1] pt-2.5 text-[16px] font-bold text-[#05080f] md:text-[#091b36]">
              <span>Grand Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Print Footer Thank-You Note */}
        <div className="mt-6 hidden border-t border-[#e9eef3] pt-4 text-center text-[12px] leading-5 text-[#475569] print:block">
          <p className="font-semibold text-[#091b36]">
            Thank you for choosing Shonkhonil.
          </p>
          <p>
            Every ensemble is inspected at our Banani atelier prior to dispatch.
            For support, call +880 1700-000000 or email concierge@shonkhonil.com.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 border-t border-[#e9eef3] p-5 sm:flex-row sm:justify-end sm:px-8">
        <button
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#cbd5e1] px-6 text-[13px] font-semibold text-[#05080f] transition-colors hover:border-[#091b36] hover:text-[#091b36] disabled:opacity-60 md:text-[12px] md:text-[#334155]"
          disabled={downloading}
          onClick={handleDownloadInvoice}
          type="button"
        >
          <FiDownload aria-hidden="true" className="size-4 shrink-0" />
          <span>{downloading ? "Downloading..." : "Download Invoice"}</span>
        </button>
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#091b36] px-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#2796b4] md:text-[12px]"
          href={order.isGuest ? "/track-order" : "/profile"}
        >
          {order.isGuest ? "Track Your Order" : "View Order in Profile"}
        </Link>
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#cbd5e1] px-6 text-[13px] font-semibold text-[#05080f] transition-colors hover:border-[#091b36] hover:text-[#091b36] md:text-[12px] md:text-[#334155]"
          href="/shop"
        >
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}
