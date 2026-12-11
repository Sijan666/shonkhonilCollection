"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getCurrentSession,
  normalizeEmail,
  normalizePhone,
} from "@/components/auth/authStorage";
import { FiDownload } from "react-icons/fi";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { downloadInvoicePdf } from "@/utils/downloadInvoicePdf";

import { TabHeading } from "./ProfileDetailsTab";
import { useCart } from "@/context/CartContext";

const ORDERS_STORAGE_KEY = "shonkhonil-orders";

function readOrders() {
  try {
    const value = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    const orders = value ? JSON.parse(value) : [];
    return Array.isArray(orders) ? orders : [];
  } catch {
    return [];
  }
}

function formatPrice(amount) {
  return `৳ ${Number(amount || 0).toLocaleString("en-BD")}`;
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default function OrderHistoryTab() {
  const router = useRouter();
  const { addToCart } = useCart();
  const [orders, setOrders] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const syncOrders = () => {
      const session = getCurrentSession();
      const sessionEmail = normalizeEmail(session?.email);
      const sessionPhone = normalizePhone(session?.phone);
      const matchingOrders = readOrders().filter((order) => {
        if (!order || !Array.isArray(order.items)) return false;

        const orderEmail = normalizeEmail(
          order.userEmail || order.customer?.email,
        );
        const customerEmail = normalizeEmail(order.customer?.email);
        const customerPhone = normalizePhone(order.customer?.phone);

        return (
          (sessionEmail && orderEmail === sessionEmail) ||
          (sessionEmail && customerEmail === sessionEmail) ||
          (sessionPhone && customerPhone === sessionPhone)
        );
      });

      setOrders(matchingOrders.sort(
        (first, second) => new Date(second.createdAt) - new Date(first.createdAt),
      ));
      setMounted(true);
    };

    syncOrders();
    window.addEventListener("storage", syncOrders);
    window.addEventListener("shonkhonil-orders-change", syncOrders);

    return () => {
      window.removeEventListener("storage", syncOrders);
      window.removeEventListener("shonkhonil-orders-change", syncOrders);
    };
  }, []);

  return (
    <section aria-labelledby="order-history-title" className="min-w-0">
      <TabHeading
        description="Your completed and in-progress atelier orders will appear here."
        eyebrow="Your collection"
        id="order-history-title"
        title="Order History"
      />

      {!mounted ? (
        <div aria-hidden="true" className="mt-6 min-h-56 rounded-2xl bg-[#f8fafc]" />
      ) : orders.length === 0 ? (
        <EmptyOrderHistory />
      ) : (
        <div className="mt-6 flex min-w-0 flex-col gap-4">
          {orders.map((order) => (
            <OrderCard
              key={order.id}
              onReorder={() => {
                const itemsByKey = new Map();
                order.items.forEach((item) => {
                  const itemKey = item.itemKey || `${item.slug || item.id}::${item.size || "M"}::${item.color || "Standard"}`;
                  const existing = itemsByKey.get(itemKey);
                  itemsByKey.set(itemKey, existing
                    ? { ...existing, quantity: existing.quantity + item.quantity }
                    : { ...item });
                });
                itemsByKey.forEach((item) => {
                  addToCart(item, {
                    size: item.size,
                    color: item.color,
                    quantity: item.quantity,
                  });
                });
                router.push("/cart");
              }}
              order={order}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function EmptyOrderHistory() {
  return (
    <div className="mt-6 rounded-2xl border border-dashed border-[#cbd5e1] bg-[#f8fafc] px-5 py-10 text-center sm:py-14">
      <span
        aria-hidden="true"
        className="mx-auto flex size-12 items-center justify-center rounded-full bg-white text-[#2796b4] shadow-sm"
      >
        <HiOutlineShoppingBag
          aria-hidden="true"
          className="size-6"
        />
      </span>
      <h3 className="mt-4 text-[16px] font-semibold text-[#091b36]">
        You haven’t placed any orders yet
      </h3>
      <p className="mx-auto mt-1 max-w-sm text-[12px] leading-5 text-[#64748b]">
        When you choose a piece from the atelier, its order details will be
        available here.
      </p>
      <Link
        className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#091b36] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[#2796b4]"
        href="/shop"
      >
        Explore the Collection
      </Link>
    </div>
  );
}

function OrderCard({ order, onReorder }) {
  const paymentLabels = {
    cod: "Cash on Delivery",
    bkash: "bKash",
    nagad: "Nagad",
    card: "Credit / Debit Card",
  };

  return (
    <article className="min-w-0 overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white">
      <div className="flex flex-col gap-3 border-b border-[#e9eef3] bg-[#f8fafc] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1">
          <div>
            <p className="text-[9px] font-semibold tracking-[0.8px] text-[#64748b] uppercase">
              Order
            </p>
            <p className="break-all text-[12px] font-bold text-[#091b36]">{order.id}</p>
          </div>
          <div>
            <p className="text-[9px] font-semibold tracking-[0.8px] text-[#64748b] uppercase">
              Placed
            </p>
            <p className="text-[11px] font-medium text-[#334155]">
              {formatDate(order.createdAt)}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="rounded-full bg-[#e9f8f1] px-3 py-1 text-[10px] font-semibold text-[#176447]">
            {order.status || "Confirmed"}
          </span>
          <span className="text-[13px] font-bold text-[#091b36]">
            {formatPrice(order.total)}
          </span>
        </div>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-5 p-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="flex min-w-0 flex-col gap-3">
          {(order.items || []).map((item, index) => (
            <div
              className="flex min-w-0 items-center gap-3"
              key={`${item.itemKey || item.id}-${index}`}
            >
              <div className="relative aspect-[4/5] w-12 shrink-0 overflow-hidden rounded-md bg-[#f0f3ff]">
                {item.image && (
                  <Image
                    alt={item.title || "Ordered piece"}
                    className="object-cover"
                    fill
                    sizes="48px"
                    src={item.image}
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="break-words text-[11px] font-semibold leading-4 text-[#091b36]">
                  {item.title}
                </p>
                <p className="mt-1 text-[9px] text-[#64748b]">
                  {[item.size && `Size ${item.size}`, item.color, `Qty ${item.quantity}`]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <span className="shrink-0 text-[10px] font-semibold text-[#334155]">
                {formatPrice(Number(item.price || 0) * Number(item.quantity || 1))}
              </span>
            </div>
          ))}
        </div>

        <aside className="min-w-0 rounded-xl bg-[#f8fafc] p-3.5">
          <h4 className="text-[10px] font-bold tracking-[0.7px] text-[#2796b4] uppercase">
            Receipt Details
          </h4>
          <p className="mt-2 break-words text-[10px] leading-4 text-[#475569]">
            {order.shippingAddress?.streetAddress}, {order.shippingAddress?.area}, {order.shippingAddress?.district}
          </p>
          <p className="mt-2 text-[10px] text-[#64748b]">
            Payment: {paymentLabels[order.paymentMethod] || order.paymentMethod}
          </p>
          <div className="mt-3 border-t border-[#dce4ec] pt-2 text-[10px]">
            <ReceiptLine label="Subtotal" value={formatPrice(order.subtotal)} />
            <ReceiptLine
              label="Delivery"
              value={order.deliveryFee > 0 ? formatPrice(order.deliveryFee) : "Free"}
            />
            {order.discount > 0 && (
              <ReceiptLine label="Promo savings" value={`−${formatPrice(order.discount)}`} />
            )}
            <ReceiptLine label="Total" value={formatPrice(order.total)} strong />
          </div>
          <div className="mt-3 flex flex-col gap-2">
            <button
              className="min-h-9 w-full cursor-pointer rounded-full bg-[#091b36] px-3 text-[11px] font-semibold text-white transition-colors hover:bg-[#2796b4]"
              onClick={onReorder}
              type="button"
            >
              Reorder
            </button>
            <button
              className="inline-flex min-h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white px-3 text-[11px] font-semibold text-[#091b36] transition-colors hover:border-[#2796b4] hover:text-[#2796b4]"
              onClick={() => downloadInvoicePdf(order)}
              type="button"
            >
              <FiDownload aria-hidden="true" className="size-3.5 shrink-0" />
              <span>Download Invoice</span>
            </button>
          </div>
        </aside>
      </div>
    </article>
  );
}

function ReceiptLine({ label, value, strong = false }) {
  return (
    <div className={`flex items-center justify-between gap-2 py-1 ${strong ? "font-bold text-[#091b36]" : "text-[#64748b]"}`}>
      <span>{label}</span>
      <span className="text-right">{value}</span>
    </div>
  );
}
