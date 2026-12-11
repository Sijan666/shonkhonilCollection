"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getCurrentSession } from "@/components/auth/authStorage";
import { readAddresses } from "@/components/profile/profileStorage";
import { useCart } from "@/context/CartContext";
import CheckoutFields from "./CheckoutFields";
import CheckoutOrderSummary from "./CheckoutOrderSummary";
import { checkoutSchema } from "./checkoutSchema";
import OrderConfirmation from "./OrderConfirmation";
import { FiUser } from "react-icons/fi";
import { HiOutlineShoppingBag } from "react-icons/hi2";

const ORDER_STORAGE_KEY = "shonkhonil-orders";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  district: "",
  area: "",
  streetAddress: "",
  deliveryNote: "",
  paymentMethod: "cod",
  walletNumber: "",
  transactionId: "",
  cardholderName: "",
  cardNumber: "",
  cardExpiry: "",
  cardCvv: "",
};

function readOrders() {
  try {
    const value = window.localStorage.getItem(ORDER_STORAGE_KEY);
    const orders = value ? JSON.parse(value) : [];
    return Array.isArray(orders) ? orders : [];
  } catch {
    return [];
  }
}

function makeOrderId() {
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const timeSuffix = String(Date.now()).slice(-6);
  return `SHK-${timeSuffix}-${randomCode}`;
}

export default function CheckoutExperience() {
  const router = useRouter();
  const {
    items,
    mounted,
    subtotal,
    deliveryFee,
    appliedPromo,
    discountAmount,
    grandTotal,
    clearCart,
    applyPromoCode,
    removePromoCode,
  } = useCart();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [addresses, setAddresses] = useState([]);
  const [order, setOrder] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [formNotice, setFormNotice] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState("");
  const [isGuest, setIsGuest] = useState(true);
  const dirtyFields = useRef(new Set());
  const submitLock = useRef(false);

  useEffect(() => {
    const syncCheckoutSession = () => {
      const session = getCurrentSession();

      if (session && typeof session === "object") {
        setIsGuest(false);
        const savedAddresses = readAddresses().filter(
          (address) => address && address.id,
        );
        setAddresses(savedAddresses);

        setForm((current) => ({
          ...current,
          fullName: dirtyFields.current.has("fullName")
            ? current.fullName
            : session.fullName || "",
          email: dirtyFields.current.has("email")
            ? current.email
            : session.email || "",
          phone: dirtyFields.current.has("phone")
            ? current.phone
            : session.phone || "",
        }));

        const defaultAddress = savedAddresses.find((address) => address.isDefault);
        if (defaultAddress) {
          applyAddress(defaultAddress, { onlyUntouched: true });
        }
      } else {
        setIsGuest(true);
        setAddresses([]);
      }
    };

    syncCheckoutSession();

    const requestedOrderId = new URLSearchParams(
      window.location.search,
    ).get("order");
    if (requestedOrderId) {
      const savedOrder = readOrders().find(
        (entry) =>
          entry?.id === requestedOrderId && Array.isArray(entry.items),
      );
      if (savedOrder) {
        setOrder(savedOrder);
      }
    }

    window.addEventListener("storage", syncCheckoutSession);
    window.addEventListener("shonkhonil-auth-change", syncCheckoutSession);

    return () => {
      window.removeEventListener("storage", syncCheckoutSession);
      window.removeEventListener("shonkhonil-auth-change", syncCheckoutSession);
    };
  }, []);

  function applyAddress(address, options = {}) {
    setForm((current) => {
      const next = { ...current };
      const addressValues = {
        fullName: address.recipientName || "",
        phone: address.phone || "",
        district: address.district || "",
        area: address.area || "",
        streetAddress: address.streetAddress || "",
      };

      Object.entries(addressValues).forEach(([field, value]) => {
        if (!options.onlyUntouched || !dirtyFields.current.has(field)) {
          next[field] = value;
        }
      });

      return next;
    });
    setErrors((current) => ({
      ...current,
      district: undefined,
      area: undefined,
      streetAddress: undefined,
      phone: undefined,
      fullName: undefined,
    }));
  }

  function handleAddressSelect(addressId) {
    const address = addresses.find((entry) => entry.id === addressId);
    if (address) {
      applyAddress(address);
    }
  }

  function handleChange(name, value) {
    dirtyFields.current.add(name);
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setFormNotice("");

    if (name === "email" && appliedPromo === "SHONKHONIL15") {
      removePromoCode();
      setPromoFeedback("Email updated. Apply the code again to confirm eligibility.");
    }
  }

  function handleApplyPromo() {
    const result = applyPromoCode(promoInput, form.email);

    if (!result.ok) {
      setPromoFeedback(result.message);
      return;
    }

    setPromoFeedback(result.message);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (submitLock.current) return;
    setFormNotice("");

    const activeSession = getCurrentSession();
    const guestCheckout = !activeSession || typeof activeSession !== "object";

    const result = checkoutSchema.safeParse(form);
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      window.requestAnimationFrame(() => {
        const firstInvalidField = document.querySelector(
          '[aria-invalid="true"]',
        );
        firstInvalidField?.focus({ preventScroll: true });
        firstInvalidField?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      });
      return;
    }

    if (!mounted || items.length === 0) {
      setFormNotice("Your shopping bag is empty.");
      return;
    }

    submitLock.current = true;
    setIsBusy(true);
    const customer = {
      fullName: result.data.fullName,
      email: result.data.email || "",
      phone: result.data.phone,
    };
    const orderDiscount = discountAmount;
    const createdOrder = {
      id: makeOrderId(),
      createdAt: new Date().toISOString(),
      status: "Confirmed",
      isGuest: guestCheckout,
      customerName: result.data.fullName,
      customerPhone: result.data.phone,
      customerEmail: result.data.email || "",
      customer,
      shippingAddress: {
        district: result.data.district,
        area: result.data.area,
        streetAddress: result.data.streetAddress,
        deliveryNote: result.data.deliveryNote || "",
      },
      paymentMethod: result.data.paymentMethod,
      items: items.map((item) => ({ ...item })),
      subtotal,
      deliveryFee,
      discount: orderDiscount,
      promoCode: appliedPromo || "",
      total: grandTotal,
      userEmail: activeSession?.email || result.data.email || "",
    };

    try {
      const nextOrders = [...readOrders(), createdOrder];
      window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(nextOrders));
      window.dispatchEvent(new Event("shonkhonil-orders-change"));
      clearCart();
      setOrder(createdOrder);
      router.replace(
        `/checkout?order=${encodeURIComponent(createdOrder.id)}`,
        { scroll: false },
      );
    } catch {
      setFormNotice("We could not save your order. Please try again.");
    } finally {
      submitLock.current = false;
      setIsBusy(false);
    }
  }

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="min-h-80 rounded-2xl border border-[#e2e8f0] bg-white"
      />
    );
  }

  if (order) {
    return <OrderConfirmation order={order} />;
  }

  if (items.length === 0) {
    return <EmptyCheckout />;
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {isGuest && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2796b4]/30 bg-white px-4 py-3.5 shadow-[0_6px_20px_-12px_rgba(9,27,54,0.16)] sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#091b36] text-[#62d4ff]">
              <FiUser aria-hidden="true" className="size-4 shrink-0" />
            </span>
            <p className="min-w-0 text-[14px] leading-5 text-[#05080f] md:text-[13px] md:text-[#091b36]">
              <span className="font-semibold">Checking out as a Guest</span> — Have
              an account?{" "}
              <Link
                className="font-semibold text-[#2796b4] underline underline-offset-4 transition-colors hover:text-[#091b36]"
                href="/login?redirect=/checkout"
              >
                Log in for saved addresses
              </Link>
            </p>
          </div>
        </div>
      )}
      {formNotice && (
        <p
          aria-live="polite"
          className="mb-5 rounded-xl border border-[#f0d5b5] bg-[#fffaf3] px-4 py-3 text-[12px] text-[#825a24]"
        >
          {formNotice}
        </p>
      )}
      <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-7">
        <CheckoutFields
          addresses={addresses}
          errors={errors}
          form={form}
          onAddressSelect={handleAddressSelect}
          onChange={handleChange}
        />
        <CheckoutOrderSummary
          appliedPromo={appliedPromo}
          deliveryFee={deliveryFee}
          discount={discountAmount}
          isBusy={isBusy}
          items={items}
          onApplyPromo={handleApplyPromo}
          onRemovePromo={() => {
            removePromoCode();
            setPromoFeedback("");
          }}
          onPromoInputChange={(value) => {
            setPromoInput(value.toUpperCase());
            removePromoCode();
            setPromoFeedback("");
          }}
          promoFeedback={promoFeedback}
          promoInput={promoInput}
          subtotal={subtotal}
        />
      </div>
    </form>
  );
}

function EmptyCheckout() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-[#e2e8f0] bg-white px-5 py-12 text-center shadow-[0_12px_35px_-20px_rgba(9,27,54,0.22)] sm:py-16">
      <span className="flex size-14 items-center justify-center rounded-full bg-[#eff8fb] text-[#2796b4]">
        <HiOutlineShoppingBag
          aria-hidden="true"
          className="size-7"
        />
      </span>
      <h2 className="mt-4 text-[20px] font-semibold text-[#091b36]">
        Your shopping bag is currently empty
      </h2>
      <p className="mt-2 max-w-sm text-[13px] leading-5 text-[#64748b]">
        Choose a piece from the collection to begin checkout.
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
