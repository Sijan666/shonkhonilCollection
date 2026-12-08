"use client";

import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import PageBanner from "@/components/ui/PageBanner";
import { useCart } from "@/context/CartContext";
import PromoCodeField from "@/components/checkout/PromoCodeField";
import { getCurrentSession } from "@/components/auth/authStorage";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function formatPrice(amount) {
  return `৳ ${amount.toLocaleString("en-BD")}`;
}

export default function CartPage() {
  const router = useRouter();
  const {
    items,
    mounted,
    makeItemKey,
    subtotal,
    deliveryFee,
    appliedPromo,
    discountAmount,
    grandTotal,
    applyPromoCode,
    removePromoCode,
    updateQuantity,
    removeFromCart,
  } = useCart();
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState("");
  const [isSignedIn, setIsSignedIn] = useState(null);

  useEffect(() => {
    const syncAuthentication = () => {
      setIsSignedIn(Boolean(getCurrentSession()));
    };

    syncAuthentication();
    window.addEventListener("storage", syncAuthentication);
    window.addEventListener("shonkhonil-auth-change", syncAuthentication);

    return () => {
      window.removeEventListener("storage", syncAuthentication);
      window.removeEventListener("shonkhonil-auth-change", syncAuthentication);
    };
  }, []);

  function handleProceedToCheckout() {
    const destination = getCurrentSession()
      ? "/checkout"
      : "/login?redirect=/checkout";

    router.push(destination);
  }

  function handleApplyPromo() {
    const result = applyPromoCode(promoInput);
    setPromoFeedback(result.message || "");
  }

  return (
    <main className="min-h-screen overflow-x-clip bg-[#f8fafc] pb-14">
      <PageBanner
        currentPage="Shopping Bag"
        eyebrow="YOUR SELECTION"
        subtitle="Review your selected couture pieces before checkout."
        title="Shopping Bag"
      />
      <Container className="py-10 md:py-14">
        {!mounted ? (
          <div aria-hidden="true" className="min-h-72 rounded-2xl bg-white" />
        ) : items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-7">
            <section aria-label="Shopping bag items" className="flex min-w-0 flex-col gap-3">
              {items.map((item) => {
                const itemKey = makeItemKey(item);
                return (
                  <article
                    className="flex min-w-0 flex-col gap-4 rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-[0_8px_28px_-20px_rgba(9,27,54,0.2)] sm:flex-row sm:items-center sm:p-5"
                    key={itemKey}
                  >
                    <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-xl bg-[#f0f3ff] sm:size-28">
                      <Image
                        alt={item.title}
                        className="object-cover"
                        fill
                        sizes="(max-width: 640px) calc(100vw - 64px), 112px"
                        src={item.image}
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-3">
                      <div className="flex min-w-0 items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link
                            className="break-words text-[15px] font-semibold leading-5 text-[#091b36] hover:text-[#2796b4]"
                            href={item.slug ? `/shop/${item.slug}` : "/shop"}
                          >
                            {item.title}
                          </Link>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {item.size && <OptionTag label="Size" value={item.size} />}
                            {item.color && <OptionTag label="Color" value={item.color} />}
                          </div>
                        </div>
                        <button
                          aria-label={`Remove ${item.title} from bag`}
                          className="shrink-0 text-[11px] font-semibold text-[#64748b] underline-offset-4 hover:text-[#a13e3e] hover:underline"
                          onClick={() => removeFromCart(itemKey)}
                          type="button"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex h-9 items-center rounded-full border border-[#d9e1ea] px-1">
                          <button
                            aria-label={`Decrease ${item.title} quantity`}
                            className="flex size-8 items-center justify-center rounded-full text-[#091b36] hover:bg-[#f1f5f9]"
                            onClick={() => updateQuantity(itemKey, item.quantity - 1)}
                            type="button"
                          >
                            −
                          </button>
                          <span className="min-w-8 text-center text-[12px] font-semibold text-[#091b36]">
                            {item.quantity}
                          </span>
                          <button
                            aria-label={`Increase ${item.title} quantity`}
                            className="flex size-8 items-center justify-center rounded-full text-[#091b36] hover:bg-[#f1f5f9]"
                            onClick={() => updateQuantity(itemKey, item.quantity + 1)}
                            type="button"
                          >
                            +
                          </button>
                        </div>
                        <p className="text-[14px] font-semibold text-[#091b36]">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>

            <aside className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_12px_35px_-20px_rgba(9,27,54,0.22)] sm:p-6 lg:sticky lg:top-28">
              <h2 className="text-[18px] font-semibold text-[#091b36]">
                Order Summary
              </h2>
              <div className="mt-5 flex flex-col gap-3 border-b border-[#e9eef3] pb-4 text-[13px]">
                <SummaryLine label="Subtotal" value={formatPrice(subtotal)} />
                {appliedPromo && (
                  <SummaryLine
                    label={`Promo Discount · ${appliedPromo}`}
                    value={`−${formatPrice(discountAmount)}`}
                  />
                )}
                <SummaryLine
                  label="Delivery"
                  value={deliveryFee ? formatPrice(deliveryFee) : "Free"}
                />
                <p className="text-[10px] leading-4 text-[#64748b]">
                  Free delivery on orders above ৳5,000.
                </p>
              </div>
              <PromoCodeField
                appliedCode={appliedPromo}
                message={promoFeedback}
                onApply={handleApplyPromo}
                onChange={(value) => {
                  setPromoInput(value);
                  removePromoCode();
                  setPromoFeedback("");
                }}
                onRemove={() => {
                  removePromoCode();
                  setPromoFeedback("");
                }}
                value={promoInput}
              />
              <div className="flex items-center justify-between gap-3 py-4 text-[15px] font-bold text-[#091b36]">
                <span>Grand Total</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>
              {isSignedIn === false && (
                <p className="mb-2 text-center text-[11px] leading-5 text-[#64748b]">
                  Member sign-in required to complete your order.
                </p>
              )}
              <button
                className="flex min-h-12 w-full items-center justify-center rounded-full bg-[#091b36] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2796b4]"
                onClick={handleProceedToCheckout}
                type="button"
              >
                Proceed to Checkout
              </button>
              <Link
                className="mt-4 block text-center text-[12px] font-semibold text-[#1684a2] hover:underline"
                href="/shop"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </Container>
    </main>
  );
}

function EmptyCart() {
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
          <path d="M5 8h14l1 12H4L5 8Z" />
          <path d="M9 9V6a3 3 0 0 1 6 0v3" />
        </svg>
      </span>
      <h2 className="mt-4 text-[20px] font-semibold text-[#091b36]">
        Your shopping bag is currently empty
      </h2>
      <p className="mt-2 max-w-sm text-[13px] leading-5 text-[#64748b]">
        Explore the collection and find a piece made for your next occasion.
      </p>
      <Link
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#091b36] px-6 text-[13px] font-semibold text-white hover:bg-[#2796b4]"
        href="/shop"
      >
        Explore the Collection
      </Link>
    </section>
  );
}

function OptionTag({ label, value }) {
  return (
    <span className="rounded-full bg-[#f1f5f9] px-2.5 py-1 text-[10px] font-medium text-[#475569]">
      {label}: {value}
    </span>
  );
}

function SummaryLine({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 text-[#475569]">
      <span>{label}</span>
      <span className="font-medium text-[#091b36]">{value}</span>
    </div>
  );
}
