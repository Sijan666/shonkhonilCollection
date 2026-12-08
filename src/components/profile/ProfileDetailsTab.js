"use client";

import { useEffect, useState } from "react";
import { profileSchema } from "@/components/auth/authSchemas";
import { FieldError, inputClassName } from "@/components/auth/AuthControls";
import { updateCurrentUserProfile } from "@/components/auth/authStorage";

const emptyProfile = {
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  preferredSize: "",
};

export default function ProfileDetailsTab({ profile, onSave }) {
  const [form, setForm] = useState({ ...emptyProfile, ...profile });
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");

  useEffect(() => {
    // Reset the editor when its parent profile record changes.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm({ ...emptyProfile, ...profile });
  }, [profile]);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setNotice("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("");
    const result = profileSchema.safeParse(form);

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    setErrors({});
    const updateResult = updateCurrentUserProfile(result.data);

    if (!updateResult.ok && updateResult.reason === "duplicate") {
      const duplicateErrors = {
        email: ["An account with this email address already exists."],
        phone: ["An account with this phone number already exists."],
      };
      setErrors(duplicateErrors);
      return;
    }

    if (!updateResult.ok) {
      setNotice("Your profile could not be saved. Please sign in again.");
      return;
    }

    const saved = onSave(updateResult.user);
    setNotice(saved ? "Profile updated successfully" : "Your profile could not be saved.");
  }

  return (
    <section aria-labelledby="profile-details-title" className="min-w-0">
      <TabHeading
        eyebrow="Your member profile"
        title="Profile Details"
        description="Keep your contact details and style preferences up to date."
        id="profile-details-title"
      />

      <form className="mt-7" onSubmit={handleSubmit} noValidate>
        <div className="grid min-w-0 grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
          <FormField
            error={errors.fullName?.[0]}
            id="profile-full-name"
            label="Full Name"
          >
            <input
              autoComplete="name"
              className={inputClassName}
              id="profile-full-name"
              aria-describedby={errors.fullName ? "profile-full-name-error" : undefined}
              aria-invalid={Boolean(errors.fullName)}
              onChange={(event) => updateField("fullName", event.target.value)}
              value={form.fullName}
            />
          </FormField>

          <FormField
            error={errors.email?.[0]}
            id="profile-email"
            label="Email Address"
          >
            <input
              autoComplete="email"
              className={inputClassName}
              id="profile-email"
              aria-describedby={errors.email ? "profile-email-error" : undefined}
              aria-invalid={Boolean(errors.email)}
              onChange={(event) => updateField("email", event.target.value)}
              type="email"
              value={form.email}
            />
          </FormField>

          <FormField
            error={errors.phone?.[0]}
            id="profile-phone"
            label="Bangladeshi Phone Number"
          >
            <input
              autoComplete="tel"
              className={inputClassName}
              id="profile-phone"
              aria-describedby={errors.phone ? "profile-phone-error" : undefined}
              aria-invalid={Boolean(errors.phone)}
              onChange={(event) => updateField("phone", event.target.value)}
              type="tel"
              value={form.phone}
            />
          </FormField>

          <FormField
            error={errors.dateOfBirth?.[0]}
            id="profile-date-of-birth"
            label="Date of Birth"
          >
            <input
              autoComplete="bday"
              className={inputClassName}
              id="profile-date-of-birth"
              aria-describedby={errors.dateOfBirth ? "profile-date-of-birth-error" : undefined}
              aria-invalid={Boolean(errors.dateOfBirth)}
              onChange={(event) => updateField("dateOfBirth", event.target.value)}
              type="date"
              value={form.dateOfBirth || ""}
            />
          </FormField>

          <FormField
            error={errors.preferredSize?.[0]}
            id="profile-preferred-size"
            label="Preferred Size"
          >
            <select
              className={inputClassName}
              id="profile-preferred-size"
              aria-describedby={errors.preferredSize ? "profile-preferred-size-error" : undefined}
              aria-invalid={Boolean(errors.preferredSize)}
              onChange={(event) => updateField("preferredSize", event.target.value)}
              value={form.preferredSize}
            >
              <option value="">Select a size</option>
              {["XS", "S", "M", "L", "XL"].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        {notice && (
          <p
            aria-live="polite"
            className="mt-5 rounded-xl border border-[#b8e3d4] bg-[#f0faf5] px-4 py-3 text-[13px] font-medium text-[#176b4d]"
          >
            {notice}
          </p>
        )}

        <button
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#091b36] px-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#2796b4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2796b4]"
          type="submit"
        >
          Save Changes
        </button>
      </form>
    </section>
  );
}

export function TabHeading({ description, eyebrow, id, title }) {
  return (
    <header className="border-b border-[#e9eef3] pb-5">
      <p className="text-[10px] font-semibold tracking-[0.16em] text-[#2796b4] uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-1.5 text-[22px] font-semibold leading-tight text-[#091b36] sm:text-[26px]" id={id}>
        {title}
      </h2>
      <p className="mt-2 text-[12px] leading-5 text-[#64748b] sm:text-[13px]">
        {description}
      </p>
    </header>
  );
}

function FormField({ children, error, id, label }) {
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
