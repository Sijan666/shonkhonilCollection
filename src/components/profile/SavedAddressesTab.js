"use client";

import { useState } from "react";
import { addressSchema } from "@/components/auth/authSchemas";
import { FieldError, inputClassName } from "@/components/auth/AuthControls";
import { TabHeading } from "./ProfileDetailsTab";

const emptyAddress = {
  label: "",
  recipientName: "",
  phone: "",
  district: "",
  streetAddress: "",
  isDefault: false,
};

export default function SavedAddressesTab({ addresses, onSaveAddresses }) {
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(emptyAddress);
  const [errors, setErrors] = useState({});

  function startAddAddress() {
    setEditingAddressId(null);
    setForm({ ...emptyAddress });
    setErrors({});
    setFormOpen(true);
  }

  function startEditAddress(address) {
    setEditingAddressId(address.id);
    setForm({ ...emptyAddress, ...address });
    setErrors({});
    setFormOpen(true);
  }

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const result = addressSchema.safeParse(form);

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    const savedAddress = {
      ...result.data,
      id: editingAddressId || `address-${Date.now()}`,
    };
    let nextAddresses = editingAddressId
      ? addresses.map((address) =>
          address.id === editingAddressId ? savedAddress : address,
        )
      : [...addresses, savedAddress];

    if (savedAddress.isDefault) {
      nextAddresses = nextAddresses.map((address) => ({
        ...address,
        isDefault: address.id === savedAddress.id,
      }));
    }

    const saved = onSaveAddresses(nextAddresses);

    if (saved) {
      setFormOpen(false);
      setEditingAddressId(null);
    }
  }

  function deleteAddress(addressId) {
    const nextAddresses = addresses.filter((address) => address.id !== addressId);

    onSaveAddresses(nextAddresses);
  }

  return (
    <section aria-labelledby="saved-addresses-title" className="min-w-0">
      <TabHeading
        description="Save the destinations where your atelier selections should arrive."
        eyebrow="Delivery preferences"
        id="saved-addresses-title"
        title="Saved Addresses"
      />

      <div className="mt-6 flex flex-col gap-3">
        {addresses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#cbd5e1] bg-[#f8fafc] px-5 py-8 text-center">
            <p className="text-[14px] font-semibold text-[#091b36]">
              No saved addresses yet
            </p>
            <p className="mx-auto mt-1 max-w-sm text-[12px] leading-5 text-[#64748b]">
              Add a delivery address to make future atelier orders easier.
            </p>
          </div>
        ) : (
          addresses.map((address) => (
            <article
              className="min-w-0 rounded-2xl border border-[#e2e8f0] bg-white p-4 sm:p-5"
              key={address.id}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <h3 className="text-[14px] font-semibold text-[#091b36]">
                    {address.label}
                  </h3>
                  {address.isDefault && (
                    <span className="rounded-full bg-[#eff8fb] px-2.5 py-1 text-[9px] font-semibold tracking-wide text-[#176b85] uppercase">
                      Default
                    </span>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <button
                    className="text-[11px] font-semibold text-[#1684a2] hover:underline"
                    onClick={() => startEditAddress(address)}
                    type="button"
                  >
                    Edit
                  </button>
                  <button
                    className="text-[11px] font-semibold text-[#a13e3e] hover:underline"
                    onClick={() => deleteAddress(address.id)}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="mt-2 break-words text-[12px] font-medium text-[#334155]">
                {address.recipientName}
              </p>
              <p className="mt-1 break-all text-[11px] text-[#64748b]">
                {address.phone}
              </p>
              <p className="mt-1 break-words text-[12px] leading-5 text-[#64748b]">
                {address.streetAddress}, {address.district}
              </p>
            </article>
          ))
        )}
      </div>

      <button
        className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-[#091b36] px-5 text-[12px] font-semibold text-[#091b36] transition-colors hover:bg-[#091b36] hover:text-white"
        onClick={startAddAddress}
        type="button"
      >
        Add New Address
      </button>

      {formOpen && (
        <AddressForm
          errors={errors}
          form={form}
          onCancel={() => setFormOpen(false)}
          onChange={updateField}
          onSubmit={handleSubmit}
          title={editingAddressId ? "Edit Address" : "Add an Address"}
        />
      )}
    </section>
  );
}

function AddressForm({ errors, form, onCancel, onChange, onSubmit, title }) {
  return (
    <div className="mt-6 rounded-2xl border border-[#d9e1ea] bg-[#f8fafc] p-4 sm:p-5">
      <h3 className="text-[16px] font-semibold text-[#091b36]">{title}</h3>
      <form className="mt-4 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={onSubmit} noValidate>
        <AddressField error={errors.label?.[0]} id="address-label" label="Address Label">
          <select
            className={inputClassName}
            id="address-label"
            aria-describedby={errors.label ? "address-label-error" : undefined}
            aria-invalid={Boolean(errors.label)}
            onChange={(event) => onChange("label", event.target.value)}
            value={form.label}
          >
            <option value="">Select an address type</option>
            <option value="Home">Home</option>
            <option value="Office">Office</option>
          </select>
        </AddressField>
        <AddressField error={errors.recipientName?.[0]} id="address-recipient" label="Recipient Name">
          <input
            autoComplete="name"
            className={inputClassName}
            id="address-recipient"
            aria-describedby={errors.recipientName ? "address-recipient-error" : undefined}
            aria-invalid={Boolean(errors.recipientName)}
            onChange={(event) => onChange("recipientName", event.target.value)}
            value={form.recipientName}
          />
        </AddressField>
        <AddressField error={errors.phone?.[0]} id="address-phone" label="BD Phone Number">
          <input
            autoComplete="tel"
            className={inputClassName}
            id="address-phone"
            aria-describedby={errors.phone ? "address-phone-error" : undefined}
            aria-invalid={Boolean(errors.phone)}
            onChange={(event) => onChange("phone", event.target.value)}
            type="tel"
            value={form.phone}
          />
        </AddressField>
        <AddressField error={errors.district?.[0]} id="address-district" label="District / City">
          <input
            autoComplete="address-level2"
            className={inputClassName}
            id="address-district"
            aria-describedby={errors.district ? "address-district-error" : undefined}
            aria-invalid={Boolean(errors.district)}
            onChange={(event) => onChange("district", event.target.value)}
            value={form.district}
          />
        </AddressField>
        <AddressField
          error={errors.streetAddress?.[0]}
          id="address-street"
          label="Full Street Address"
          wide
        >
          <textarea
            autoComplete="street-address"
            className={`${inputClassName} min-h-24 resize-y py-3`}
            id="address-street"
            aria-describedby={errors.streetAddress ? "address-street-error" : undefined}
            aria-invalid={Boolean(errors.streetAddress)}
            onChange={(event) => onChange("streetAddress", event.target.value)}
            value={form.streetAddress}
          />
        </AddressField>
        <label className="flex items-center gap-2 text-[12px] text-[#475569] sm:col-span-2">
          <input
            checked={form.isDefault}
            className="size-4 accent-[#091b36]"
            onChange={(event) => onChange("isDefault", event.target.checked)}
            type="checkbox"
          />
          Make this my default address
        </label>
        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <button
            className="min-h-11 rounded-full bg-[#091b36] px-5 text-[12px] font-semibold text-white hover:bg-[#2796b4]"
            type="submit"
          >
            Save Address
          </button>
          <button
            className="min-h-11 rounded-full border border-[#cbd5e1] px-5 text-[12px] font-semibold text-[#475569] hover:bg-white"
            onClick={onCancel}
            type="button"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

function AddressField({ children, error, id, label, wide = false }) {
  return (
    <div className={`min-w-0 ${wide ? "sm:col-span-2" : ""}`}>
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
