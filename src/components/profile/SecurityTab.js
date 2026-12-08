"use client";

import { useState } from "react";
import { changePasswordSchema } from "@/components/auth/authSchemas";
import {
  FieldError,
  inputClassName,
  PasswordVisibilityButton,
} from "@/components/auth/AuthControls";
import { TabHeading } from "./ProfileDetailsTab";
import { updateCurrentUserPassword } from "@/components/auth/authStorage";

const emptyPasswordForm = {
  currentPassword: "",
  newPassword: "",
  confirmNewPassword: "",
};

export default function SecurityTab() {
  const [form, setForm] = useState(emptyPasswordForm);
  const [errors, setErrors] = useState({});
  const [visibleFields, setVisibleFields] = useState({});
  const [notice, setNotice] = useState("");

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setNotice("");

    if (name === "newPassword") {
      setErrors((current) => ({ ...current, confirmNewPassword: undefined }));
    }
  }

  function toggleVisibility(name) {
    setVisibleFields((current) => ({ ...current, [name]: !current[name] }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("");
    const result = changePasswordSchema.safeParse(form);

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    const updateResult = updateCurrentUserPassword(
      result.data.currentPassword,
      result.data.newPassword,
    );

    if (!updateResult.ok && updateResult.reason === "password") {
      setErrors({ currentPassword: ["Current password is incorrect."] });
      return;
    }

    if (!updateResult.ok) {
      setNotice("Your password could not be updated. Please sign in again.");
      return;
    }

    setErrors({});
    setForm(emptyPasswordForm);
    setNotice("Password form validated successfully.");
  }

  return (
    <section aria-labelledby="security-title" className="min-w-0">
      <TabHeading
        description="Choose a strong password to protect your member profile."
        eyebrow="Account protection"
        id="security-title"
        title="Security & Password"
      />

      <form className="mt-7 max-w-xl" onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col gap-4">
          <PasswordField
            error={errors.currentPassword?.[0]}
            id="security-current-password"
            label="Current Password"
            onChange={(value) => updateField("currentPassword", value)}
            onToggle={() => toggleVisibility("currentPassword")}
            value={form.currentPassword}
            visible={Boolean(visibleFields.currentPassword)}
          />
          <PasswordField
            error={errors.newPassword?.[0]}
            id="security-new-password"
            label="New Password"
            onChange={(value) => updateField("newPassword", value)}
            onToggle={() => toggleVisibility("newPassword")}
            value={form.newPassword}
            visible={Boolean(visibleFields.newPassword)}
          />
          <PasswordField
            error={errors.confirmNewPassword?.[0]}
            id="security-confirm-password"
            label="Confirm New Password"
            onChange={(value) => updateField("confirmNewPassword", value)}
            onToggle={() => toggleVisibility("confirmNewPassword")}
            value={form.confirmNewPassword}
            visible={Boolean(visibleFields.confirmNewPassword)}
          />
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
          className="mt-6 min-h-11 rounded-full bg-[#091b36] px-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#2796b4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2796b4]"
          type="submit"
        >
          Update Password
        </button>
      </form>
    </section>
  );
}

function PasswordField({ error, id, label, onChange, onToggle, value, visible }) {
  return (
    <div>
      <label
        className="mb-1.5 block text-[12px] font-semibold text-[#334155]"
        htmlFor={id}
      >
        {label}
      </label>
      <div className="relative">
        <input
          autoComplete="current-password"
          className={`${inputClassName} pr-12`}
          id={id}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={Boolean(error)}
          onChange={(event) => onChange(event.target.value)}
          type={visible ? "text" : "password"}
          value={value}
        />
        <PasswordVisibilityButton onClick={onToggle} visible={visible} />
      </div>
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}
