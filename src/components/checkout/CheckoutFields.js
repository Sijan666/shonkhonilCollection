"use client";

import { cloneElement } from "react";
import { FieldError, inputClassName } from "@/components/auth/AuthControls";

const districts = [
  "Dhaka",
  "Chattogram",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Barishal",
  "Rangpur",
  "Mymensingh",
];

const paymentOptions = [
  { value: "cod", label: "Cash on Delivery", detail: "Pay when your order arrives." },
  { value: "bkash", label: "bKash", detail: "Pay with your bKash wallet." },
  { value: "nagad", label: "Nagad", detail: "Pay with your Nagad wallet." },
  { value: "card", label: "Credit / Debit Card", detail: "Use a supported payment card." },
];

export default function CheckoutFields({
  addresses,
  errors,
  form,
  onAddressSelect,
  onChange,
}) {
  return (
    <div className="flex min-w-0 flex-col gap-7">
      <section className="rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-[0_10px_30px_-22px_rgba(9,27,54,0.25)] sm:p-6">
        <SectionHeading
          description="Add the contact and destination for this delivery."
          number="01"
          title="Contact & Delivery"
        />

        {addresses.length > 0 && (
          <label className="mt-5 block">
            <span className="mb-1.5 block text-[12px] font-semibold text-[#334155]">
              Use a saved address
            </span>
            <select
              className={inputClassName}
              defaultValue=""
              onChange={(event) => onAddressSelect(event.target.value)}
            >
              <option value="">Choose an address</option>
              {addresses.map((address) => (
                <option key={address.id} value={address.id}>
                  {address.label} · {address.streetAddress}, {address.district}
                </option>
              ))}
            </select>
          </label>
        )}

        <div className="mt-5 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField error={errors.fullName?.[0]} id="checkout-name" label="Full Name">
            <input
              autoComplete="name"
              className={inputClassName}
              id="checkout-name"
              onChange={(event) => onChange("fullName", event.target.value)}
              value={form.fullName}
            />
          </FormField>
          <FormField error={errors.email?.[0]} id="checkout-email" label="Email Address (Optional)">
            <input
              autoComplete="email"
              className={inputClassName}
              id="checkout-email"
              onChange={(event) => onChange("email", event.target.value)}
              type="email"
              value={form.email}
            />
          </FormField>
          <FormField error={errors.phone?.[0]} id="checkout-phone" label="Phone Number">
            <input
              autoComplete="tel"
              className={inputClassName}
              id="checkout-phone"
              onChange={(event) => onChange("phone", event.target.value)}
              type="tel"
              value={form.phone}
            />
          </FormField>
          <FormField error={errors.district?.[0]} id="checkout-district" label="District / City">
            <select
              className={inputClassName}
              id="checkout-district"
              onChange={(event) => onChange("district", event.target.value)}
              value={form.district}
            >
              <option value="">Select a district</option>
              {districts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </FormField>
          <FormField error={errors.area?.[0]} id="checkout-area" label="Area / Thana">
            <input
              autoComplete="address-level3"
              className={inputClassName}
              id="checkout-area"
              onChange={(event) => onChange("area", event.target.value)}
              value={form.area}
            />
          </FormField>
          <FormField error={errors.streetAddress?.[0]} id="checkout-street" label="Street Address" wide>
            <textarea
              autoComplete="street-address"
              className={`${inputClassName} min-h-24 resize-y py-3`}
              id="checkout-street"
              onChange={(event) => onChange("streetAddress", event.target.value)}
              value={form.streetAddress}
            />
          </FormField>
          <FormField error={errors.deliveryNote?.[0]} id="checkout-note" label="Delivery Note (Optional)" wide>
            <textarea
              className={`${inputClassName} min-h-20 resize-y py-3`}
              id="checkout-note"
              onChange={(event) => onChange("deliveryNote", event.target.value)}
              value={form.deliveryNote}
            />
          </FormField>
        </div>
      </section>

      <section className="rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-[0_10px_30px_-22px_rgba(9,27,54,0.25)] sm:p-6">
        <SectionHeading
          description="Choose how you would like to complete payment."
          number="02"
          title="Payment Method"
        />

        <div className="mt-5 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
          {paymentOptions.map((option) => {
            const selected = form.paymentMethod === option.value;

            return (
              <label
                className={`flex min-w-0 cursor-pointer gap-3 rounded-xl border p-3.5 transition-colors ${
                  selected
                    ? "border-[#2796b4] bg-[#f0f9fc] ring-1 ring-[#2796b4]/30"
                    : "border-[#dce4ec] bg-white hover:border-[#9db4c5]"
                }`}
                key={option.value}
              >
                <input
                  checked={selected}
                  className="mt-1 size-4 shrink-0 accent-[#091b36]"
                  name="paymentMethod"
                  onChange={() => onChange("paymentMethod", option.value)}
                  type="radio"
                  value={option.value}
                />
                <span className="min-w-0">
                  <span className="block break-words text-[13px] font-semibold text-[#091b36]">
                    {option.label}
                  </span>
                  <span className="mt-1 block text-[11px] leading-4 text-[#64748b]">
                    {option.detail}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        {(form.paymentMethod === "bkash" || form.paymentMethod === "nagad") && (
          <div className="mt-5 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField error={errors.walletNumber?.[0]} id="checkout-wallet" label="Wallet Number">
              <input
                autoComplete="tel"
                className={inputClassName}
                id="checkout-wallet"
                inputMode="numeric"
                maxLength={11}
                onChange={(event) => onChange("walletNumber", event.target.value.replace(/\D/g, ""))}
                type="tel"
                value={form.walletNumber}
              />
            </FormField>
            <FormField error={errors.transactionId?.[0]} id="checkout-transaction" label="Transaction ID">
              <input
                autoComplete="off"
                className={inputClassName}
                id="checkout-transaction"
                onChange={(event) => onChange("transactionId", event.target.value)}
                value={form.transactionId}
              />
            </FormField>
          </div>
        )}

        {form.paymentMethod === "card" && (
          <div className="mt-5 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField error={errors.cardholderName?.[0]} id="checkout-cardholder" label="Name on Card" wide>
              <input
                autoComplete="cc-name"
                className={inputClassName}
                id="checkout-cardholder"
                onChange={(event) => onChange("cardholderName", event.target.value)}
                value={form.cardholderName}
              />
            </FormField>
            <FormField error={errors.cardNumber?.[0]} id="checkout-card-number" label="Card Number" wide>
              <input
                autoComplete="cc-number"
                className={inputClassName}
                id="checkout-card-number"
                inputMode="numeric"
                maxLength={19}
                onChange={(event) => {
                  const digits = event.target.value.replace(/\D/g, "").slice(0, 16);
                  const formatted = digits.replace(/(.{4})/g, "$1 ").trim();
                  onChange("cardNumber", formatted);
                }}
                value={form.cardNumber}
              />
            </FormField>
            <FormField error={errors.cardExpiry?.[0]} id="checkout-card-expiry" label="Expiry (MM/YY)">
              <input
                autoComplete="cc-exp"
                className={inputClassName}
                id="checkout-card-expiry"
                inputMode="numeric"
                maxLength={5}
                onChange={(event) => {
                  const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
                  const formatted = digits.length > 2
                    ? `${digits.slice(0, 2)}/${digits.slice(2)}`
                    : digits;
                  onChange("cardExpiry", formatted);
                }}
                value={form.cardExpiry}
              />
            </FormField>
            <FormField error={errors.cardCvv?.[0]} id="checkout-card-cvv" label="Security Code">
              <input
                autoComplete="cc-csc"
                className={inputClassName}
                id="checkout-card-cvv"
                inputMode="numeric"
                maxLength={3}
                onChange={(event) => onChange("cardCvv", event.target.value.replace(/\D/g, "").slice(0, 3))}
                type="password"
                value={form.cardCvv}
              />
            </FormField>
          </div>
        )}
      </section>
    </div>
  );
}

function SectionHeading({ description, number, title }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#eff8fb] text-[11px] font-bold text-[#1684a2]">
        {number}
      </span>
      <div className="min-w-0">
        <h2 className="text-[17px] font-semibold text-[#091b36]">{title}</h2>
        <p className="mt-1 text-[11px] leading-4 text-[#64748b]">{description}</p>
      </div>
    </div>
  );
}

function FormField({ children, error, id, label, wide = false }) {
  return (
    <div className={`min-w-0 ${wide ? "sm:col-span-2" : ""}`}>
      <label
        className="mb-1.5 block text-[12px] font-semibold text-[#334155]"
        htmlFor={id}
      >
        {label}
      </label>
      {cloneElement(children, {
        "aria-describedby": error ? `${id}-error` : undefined,
        "aria-invalid": Boolean(error),
      })}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}
