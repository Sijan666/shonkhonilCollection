"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { registerSchema } from "./authSchemas";
import {
  getPostAuthRedirect,
  registerUser,
} from "./authStorage";
import {
  FieldError,
  inputClassName,
  PasswordVisibilityButton,
} from "./AuthControls";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  acceptTerms: false,
};

export default function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [visibleFields, setVisibleFields] = useState({
    password: false,
    confirmPassword: false,
  });
  const [notice, setNotice] = useState("");

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setNotice("");

    if (name === "password") {
      setErrors((current) => ({ ...current, confirmPassword: undefined }));
    }
  }

  function toggleVisibility(name) {
    setVisibleFields((current) => ({ ...current, [name]: !current[name] }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("");
    const result = registerSchema.safeParse(form);

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    const registration = registerUser(result.data);

    if (!registration.ok) {
      if (registration.field === "form") {
        setNotice("Your account could not be saved. Please try again.");
        return;
      }

      setErrors((current) => ({
        ...current,
        [registration.field]: [registration.message],
      }));
      return;
    }

    setErrors({});
    router.push(getPostAuthRedirect());
  }

  return (
    <div className="w-full">
      <div className="mb-6">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2796b4] uppercase">
          Join the atelier
        </p>
        <h2 className="mt-2 text-[25px] font-semibold leading-tight text-[#091b36] sm:text-[30px]">
          Create your account
        </h2>
        <p className="mt-2 text-[13px] leading-6 text-[#64748b]">
          Create your member profile for a more personal Shonkhonil experience.
        </p>
      </div>

      <form className="flex flex-col gap-3.5" onSubmit={handleSubmit} noValidate>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#26364a]" htmlFor="register-full-name">
            Full Name
          </label>
          <input
            autoComplete="name"
            className={inputClassName}
            id="register-full-name"
            aria-describedby={errors.fullName ? "register-full-name-error" : undefined}
            aria-invalid={Boolean(errors.fullName)}
            onChange={(event) => updateField("fullName", event.target.value)}
            placeholder="Enter your full name"
            type="text"
            value={form.fullName}
          />
          <FieldError id="register-full-name-error">{errors.fullName?.[0]}</FieldError>
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#26364a]" htmlFor="register-email">
            Email Address
          </label>
          <input
            autoComplete="email"
            className={inputClassName}
            id="register-email"
            aria-describedby={errors.email ? "register-email-error" : undefined}
            aria-invalid={Boolean(errors.email)}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="Enter your email address"
            type="email"
            value={form.email}
          />
          <FieldError id="register-email-error">{errors.email?.[0]}</FieldError>
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#26364a]" htmlFor="register-phone">
            Bangladeshi Phone Number
          </label>
          <input
            autoComplete="tel"
            className={inputClassName}
            id="register-phone"
            aria-describedby={errors.phone ? "register-phone-error" : undefined}
            aria-invalid={Boolean(errors.phone)}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="Enter your BD phone number"
            type="tel"
            value={form.phone}
          />
          <FieldError id="register-phone-error">{errors.phone?.[0]}</FieldError>
        </div>

        <PasswordField
          error={errors.password?.[0]}
          id="register-password"
          label="Password"
          onChange={(value) => updateField("password", value)}
          onToggle={() => toggleVisibility("password")}
          value={form.password}
          visible={visibleFields.password}
        />

        <PasswordField
          error={errors.confirmPassword?.[0]}
          id="register-confirm-password"
          label="Confirm Password"
          onChange={(value) => updateField("confirmPassword", value)}
          onToggle={() => toggleVisibility("confirmPassword")}
          value={form.confirmPassword}
          visible={visibleFields.confirmPassword}
        />

        <div>
          <label className="flex items-start gap-2.5 text-[12px] leading-5 text-[#475569]">
            <input
              checked={form.acceptTerms}
              className="mt-0.5 size-4 shrink-0 rounded border-[#cbd5e1] accent-[#091b36]"
              aria-describedby={errors.acceptTerms ? "register-terms-error" : undefined}
              aria-invalid={Boolean(errors.acceptTerms)}
              onChange={(event) => updateField("acceptTerms", event.target.checked)}
              type="checkbox"
            />
            <span>
              I accept the{" "}
              <Link
                className="font-semibold text-[#26364a] hover:underline"
                href="/terms"
              >
                Terms
              </Link>{" "}&amp;{" "}
              <Link
                className="font-semibold text-[#26364a] hover:underline"
                href="/privacy-policy"
              >
                Privacy Policy
              </Link>.
            </span>
          </label>
          <FieldError id="register-terms-error">{errors.acceptTerms?.[0]}</FieldError>
        </div>

        {notice && (
          <p aria-live="polite" className="rounded-xl bg-[#eff8fb] px-3.5 py-3 text-[12px] leading-5 text-[#14556a]">
            {notice}
          </p>
        )}

        <button
          className="mt-1 flex h-12 w-full items-center justify-center rounded-full bg-[#091b36] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#2796b4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2796b4]"
          type="submit"
        >
          Create Account
        </button>

      </form>

      <p className="mt-5 text-center text-[12px] leading-5 text-[#64748b]">
        Already have an account?{" "}
        <Link className="font-semibold text-[#1684a2] hover:underline" href="/login">
          Sign in →
        </Link>
      </p>
    </div>
  );
}

function PasswordField({ error, id, label, onChange, onToggle, value, visible }) {
  return (
    <div>
      <label className="mb-1.5 block text-[13px] font-semibold text-[#26364a]" htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <input
          autoComplete="new-password"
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
