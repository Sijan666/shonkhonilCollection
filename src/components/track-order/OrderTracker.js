"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { z } from "zod";
import { normalizePhone } from "@/components/auth/authStorage";
import { FieldError, inputClassName } from "@/components/auth/AuthControls";
import { FaLongArrowAltRight } from "react-icons/fa";

const orderLookupSchema = z.object({
  orderId: z.string().trim().min(1, "Enter your order reference."),
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+8801|01)[3-9]\d{8}$/, "Enter a valid Bangladeshi phone number."),
});

const orderStages = [
  "Order Confirmed",
  "Crafting & Quality Check",
  "Out for Delivery",
  "Delivered",
];

function readOrders() {
  try {
    const value = window.localStorage.getItem("shonkhonil-orders");
    const orders = value ? JSON.parse(value) : [];
    return Array.isArray(orders) ? orders : [];
  } catch {
    return [];
  }
}

function getCurrentStage(status) {
  const normalizedStatus = String(status || "confirmed").toLowerCase();
  if (normalizedStatus.includes("delivered")) return 3;
  if (normalizedStatus.includes("out for delivery")) return 2;
  if (
    normalizedStatus.includes("craft") ||
    normalizedStatus.includes("atelier")
  ) {
    return 1;
  }
  return 0;
}

function formatPrice(amount) {
  return `৳ ${Number(amount || 0).toLocaleString("en-BD")}`;
}

export default function OrderTracker() {
  const [form, setForm] = useState({ orderId: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);
  const [notice, setNotice] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Browser storage and order lookup become available after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const refreshOrder = () => {
      if (!form.orderId || !form.phone) return;
      const matching = readOrders().find(
        (item) =>
          String(item.id || "").trim().toLowerCase() ===
            form.orderId.trim().toLowerCase() &&
          normalizePhone(item.customer?.phone || item.customerPhone) ===
            normalizePhone(form.phone),
      );
      if (matching) setOrder(matching);
    };

    window.addEventListener("storage", refreshOrder);
    window.addEventListener("shonkhonil-orders-change", refreshOrder);
    return () => {
      window.removeEventListener("storage", refreshOrder);
      window.removeEventListener("shonkhonil-orders-change", refreshOrder);
    };
  }, [form.orderId, form.phone]);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setNotice("");
    setOrder(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const result = orderLookupSchema.safeParse(form);
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    const matchingOrder = readOrders().find(
      (item) =>
        String(item.id || "").trim().toLowerCase() ===
          result.data.orderId.trim().toLowerCase() &&
        normalizePhone(item.customer?.phone || item.customerPhone) ===
          normalizePhone(result.data.phone),
    );
    setErrors({});
    setOrder(matchingOrder || null);
    setNotice(
      matchingOrder
        ? ""
        : "We couldn’t find an order matching those details. Check the reference and phone number, then try again.",
    );
  }

  if (!mounted) {
    return <div aria-hidden="true" className="min-h-72 rounded-2xl bg-white" />;
  }

  return (
    <div className="mx-auto grid min-w-0 max-w-5xl grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <section className="min-w-0 rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_12px_35px_-20px_rgba(9,27,54,0.22)] sm:p-7">
        <p className="text-[10px] font-semibold tracking-[1px] text-[#2796b4] uppercase">
          Order concierge
        </p>
        <h2 className="mt-2 text-[21px] font-semibold text-[#091b36]">
          Find your order
        </h2>
        <p className="mt-2 text-[12px] leading-5 text-[#64748b]">
          Enter the reference from your confirmation and the phone number used at checkout.
        </p>

        <form
          className="mt-5 flex flex-col gap-4"
          onSubmit={handleSubmit}
          noValidate
        >
          <TrackerField
            error={errors.orderId?.[0]}
            id="track-order-id"
            label="Order Reference"
          >
            <input
              autoComplete="off"
              className={inputClassName}
              id="track-order-id"
              onChange={(event) => {
                updateField("orderId", event.target.value);
              }}
              value={form.orderId}
            />
          </TrackerField>
          <TrackerField
            error={errors.phone?.[0]}
            id="track-order-phone"
            label="Bangladeshi Phone Number"
          >
            <input
              autoComplete="tel"
              className={inputClassName}
              id="track-order-phone"
              onChange={(event) => {
                updateField("phone", event.target.value);
              }}
              type="tel"
              value={form.phone}
            />
          </TrackerField>
          {notice && (
            <p
              aria-live="polite"
              className="rounded-xl border border-[#f0d5b5] bg-[#fffaf3] px-3.5 py-3 text-[12px] leading-5 text-[#825a24]"
            >
              {notice}
            </p>
          )}
          <button
            className="min-h-12 rounded-full bg-[#091b36] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2796b4]"
            type="submit"
          >
            Track Order
          </button>
        </form>
      </section>

      {order ? <OrderStatus order={order} /> : <TrackerGuidance />}
    </div>
  );
}

function OrderStatus({ order }) {
  const currentStage = getCurrentStage(order.status);

  return (
    <section className="min-w-0 rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_12px_35px_-20px_rgba(9,27,54,0.22)] sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e9eef3] pb-4">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold tracking-[1px] text-[#2796b4] uppercase">
            Order status
          </p>
          <h2 className="mt-1 break-all text-[17px] font-semibold text-[#091b36]">
            {order.id}
          </h2>
        </div>
        <span className="rounded-full bg-[#e9f8f1] px-3 py-1 text-[10px] font-semibold text-[#176447]">
          {order.status || "Confirmed"}
        </span>
      </div>

      <ol className="mt-5 flex flex-col gap-4">
        {orderStages.map((stage, index) => {
          const complete = index <= currentStage;
          return (
            <li className="flex items-center gap-3" key={stage}>
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                  complete
                    ? "bg-[#091b36] text-white"
                    : "border border-[#cbd5e1] bg-white text-[#94a3b8]"
                }`}
              >
                {complete ? "✓" : index + 1}
              </span>
              <span
                className={`text-[12px] ${
                  complete
                    ? "font-semibold text-[#091b36]"
                    : "text-[#94a3b8]"
                }`}
              >
                {stage}
              </span>
              {index === currentStage && (
                <span className="ml-auto rounded-full bg-[#eff8fb] px-2 py-1 text-[9px] font-semibold text-[#176b85]">
                  Current
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-6 border-t border-[#e9eef3] pt-5">
        <h3 className="text-[13px] font-semibold text-[#091b36]">
          Ordered Pieces
        </h3>
        <div className="mt-3 flex flex-col gap-3">
          {(order.items || []).map((item, index) => (
            <div
              className="flex min-w-0 items-center gap-3"
              key={`${item.id || item.slug}-${index}`}
            >
              <div className="relative aspect-[4/5] w-11 shrink-0 overflow-hidden rounded-md bg-[#f0f3ff]">
                {item.image && (
                  <Image
                    alt={item.title || "Ordered piece"}
                    className="object-cover"
                    fill
                    sizes="44px"
                    src={item.image}
                  />
                )}
              </div>
              <p className="min-w-0 flex-1 break-words text-[11px] font-medium text-[#334155]">
                {item.title} <span className="text-[#64748b]">× {item.quantity}</span>
              </p>
              <span className="shrink-0 text-[10px] font-semibold text-[#091b36]">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 break-words text-[11px] leading-5 text-[#64748b]">
          Delivery to: {order.shippingAddress?.streetAddress},{" "}
          {order.shippingAddress?.area}, {order.shippingAddress?.district}
        </p>
        <p className="mt-2 flex justify-between gap-3 border-t border-[#e9eef3] pt-3 text-[13px] font-bold text-[#091b36]">
          <span>Order Total</span>
          <span>{formatPrice(order.total)}</span>
        </p>
      </div>
    </section>
  );
}

function TrackerGuidance() {
  return (
    <div className="flex min-h-72 flex-col justify-center rounded-2xl border border-dashed border-[#cbd5e1] bg-white p-6 text-center sm:p-8">
      <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#eff8fb] text-[#2796b4]">
        <FaLongArrowAltRight
          aria-hidden="true"
          className="size-6"
        />
      </span>
      <h2 className="mt-4 text-[16px] font-semibold text-[#091b36]">
        Your order journey, at a glance
      </h2>
      <p className="mt-2 text-[12px] leading-5 text-[#64748b]">
        Use the order reference and phone number from checkout to see your latest delivery stage.
      </p>
    </div>
  );
}

function TrackerField({ children, error, id, label }) {
  return (
    <div className="min-w-0">
      <label
        className="mb-1.5 block text-[12px] font-semibold text-[#334155]"
        htmlFor={id}
      >
        {label}
      </label>
      {children}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}
