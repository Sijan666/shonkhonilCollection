"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  loginSchema,
  passwordResetSchema,
  recoverySchema,
} from "./authSchemas";
import {
  authenticateUser,
  findUser,
  getPostAuthRedirect,
  resetPasswordForUser,
} from "./authStorage";
import {
  FieldError,
  inputClassName,
  PasswordVisibilityButton,
} from "./AuthControls";

const emptyErrors = {};

export default function LoginForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    identifier: "",
    password: "",
    remember: false,
  });
  const [errors, setErrors] = useState(emptyErrors);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [recovering, setRecovering] = useState(false);
  const [recoveryVerified, setRecoveryVerified] = useState(false);
  const [recoveryPassword, setRecoveryPassword] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const [recoveryPasswordVisible, setRecoveryPasswordVisible] = useState({
    newPassword: false,
    confirmPassword: false,
  });
  const [notice, setNotice] = useState("");

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setNotice("");

    if (name === "identifier" && recoveryVerified) {
      setRecoveryVerified(false);
      setRecoveryPassword({ newPassword: "", confirmPassword: "" });
    }
  }

  function handleLogin(event) {
    event.preventDefault();
    setNotice("");
    const result = loginSchema.safeParse(form);

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    setErrors(emptyErrors);
    const authentication = authenticateUser(
      result.data.identifier,
      result.data.password,
    );

    if (authentication.ok) {
      router.push(getPostAuthRedirect());
      return;
    }

    if (authentication.reason === "missing") {
      setErrors((current) => ({
        ...current,
        identifier: ["No account found with this email or phone number."],
      }));
      return;
    }

    if (authentication.reason === "password") {
      setErrors((current) => ({
        ...current,
        password: ["Incorrect password. Please try again."],
      }));
      return;
    }

    setNotice("Your account could not be opened. Please try again.");
  }

  function handleRecovery(event) {
    event.preventDefault();
    setNotice("");

    if (recoveryVerified) {
      const passwordResult = passwordResetSchema.safeParse(recoveryPassword);
      if (!passwordResult.success) {
        setErrors(passwordResult.error.flatten().fieldErrors);
        return;
      }

      const resetResult = resetPasswordForUser(
        form.identifier,
        passwordResult.data.newPassword,
      );
      if (!resetResult.ok) {
        setNotice("Your password could not be updated. Please try again.");
        return;
      }

      router.push(getPostAuthRedirect());
      return;
    }

    const result = recoverySchema.safeParse({ identifier: form.identifier });

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    if (!findUser(result.data.identifier)) {
      setErrors({
        identifier: ["No account found with this email or phone number."],
      });
      return;
    }

    setErrors(emptyErrors);
    setRecoveryVerified(true);
    setNotice("Account verified. Create a new password to continue.");
  }

  return (
    <div className="w-full">
      <div className="mb-7">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2796b4] uppercase">
          Member access
        </p>
        <h2 className="mt-2 text-[25px] font-semibold leading-tight text-[#091b36] sm:text-[30px]">
          {recovering ? "Recover your password" : "Sign in to your account"}
        </h2>
        <p className="mt-2 text-[13px] leading-6 text-[#64748b]">
          {recovering
            ? recoveryVerified
              ? "Choose a new password for your account."
              : "Enter your email or phone number to verify your account."
            : "Continue your Shonkhonil experience and find your next heirloom piece."}
        </p>
      </div>

      <form
        className="flex flex-col gap-4"
        onSubmit={recovering ? handleRecovery : handleLogin}
        noValidate
      >
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#26364a]" htmlFor="login-identifier">
            Email or BD Phone
          </label>
          <input
            autoComplete="username"
            className={inputClassName}
            id="login-identifier"
            aria-describedby={errors.identifier ? "login-identifier-error" : undefined}
            aria-invalid={Boolean(errors.identifier)}
            disabled={recovering && recoveryVerified}
            onChange={(event) => updateField("identifier", event.target.value)}
            placeholder="Enter your email address or BD phone number"
            type="text"
            value={form.identifier}
          />
          <FieldError id="login-identifier-error">{errors.identifier?.[0]}</FieldError>
        </div>

        {!recovering && (
          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-[#26364a]" htmlFor="login-password">
              Password
            </label>
            <div className="relative">
              <input
                autoComplete="current-password"
                className={`${inputClassName} pr-12`}
                id="login-password"
                aria-describedby={errors.password ? "login-password-error" : undefined}
                aria-invalid={Boolean(errors.password)}
                onChange={(event) => updateField("password", event.target.value)}
                type={passwordVisible ? "text" : "password"}
                value={form.password}
              />
              <PasswordVisibilityButton
                onClick={() => setPasswordVisible((visible) => !visible)}
                visible={passwordVisible}
              />
            </div>
            <FieldError id="login-password-error">{errors.password?.[0]}</FieldError>
          </div>
        )}

        {recovering && recoveryVerified && (
          <>
            <RecoveryPasswordField
              error={errors.newPassword?.[0]}
              id="recovery-new-password"
              label="New Password"
              onChange={(value) => {
                setRecoveryPassword((current) => ({
                  ...current,
                  newPassword: value,
                }));
                setErrors((current) => ({ ...current, newPassword: undefined }));
                setNotice("");
              }}
              onToggle={() =>
                setRecoveryPasswordVisible((current) => ({
                  ...current,
                  newPassword: !current.newPassword,
                }))
              }
              value={recoveryPassword.newPassword}
              visible={recoveryPasswordVisible.newPassword}
            />
            <RecoveryPasswordField
              error={errors.confirmPassword?.[0]}
              id="recovery-confirm-password"
              label="Confirm New Password"
              onChange={(value) => {
                setRecoveryPassword((current) => ({
                  ...current,
                  confirmPassword: value,
                }));
                setErrors((current) => ({ ...current, confirmPassword: undefined }));
                setNotice("");
              }}
              onToggle={() =>
                setRecoveryPasswordVisible((current) => ({
                  ...current,
                  confirmPassword: !current.confirmPassword,
                }))
              }
              value={recoveryPassword.confirmPassword}
              visible={recoveryPasswordVisible.confirmPassword}
            />
          </>
        )}

        {!recovering && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-[12px] text-[#475569]">
              <input
                checked={form.remember}
                className="size-4 rounded border-[#cbd5e1] accent-[#091b36]"
                onChange={(event) => updateField("remember", event.target.checked)}
                type="checkbox"
              />
              Remember me
            </label>
            <button
              className="text-[12px] font-semibold text-[#1684a2] underline-offset-4 hover:underline"
              onClick={() => {
                setRecovering(true);
                setErrors(emptyErrors);
                setNotice("");
              }}
              type="button"
            >
              Forgot Password?
            </button>
          </div>
        )}

        {notice && (
          <p aria-live="polite" className="rounded-xl bg-[#eff8fb] px-3.5 py-3 text-[12px] leading-5 text-[#14556a]">
            {notice}
          </p>
        )}

        <button
          className="mt-1 flex h-12 w-full items-center justify-center rounded-full bg-[#091b36] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#2796b4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2796b4]"
          type="submit"
        >
          {recovering
            ? recoveryVerified
              ? "Update Password"
              : "Verify Account"
            : "Sign In"}
        </button>

        {recovering ? (
          <button
            className="self-center text-[12px] font-semibold text-[#1684a2] underline-offset-4 hover:underline"
            onClick={() => {
              setRecovering(false);
              setRecoveryVerified(false);
              setRecoveryPassword({ newPassword: "", confirmPassword: "" });
              setErrors(emptyErrors);
              setNotice("");
            }}
            type="button"
          >
            Return to sign in
          </button>
        ) : null}
      </form>

      {!recovering && (
        <p className="mt-6 text-center text-[12px] leading-5 text-[#64748b]">
          New to Shonkhonil?{" "}
          <Link className="font-semibold text-[#1684a2] hover:underline" href="/register">
            Create an account →
          </Link>
        </p>
      )}
      <nav
        aria-label="Legal"
        className="mt-4 flex justify-center gap-4 text-[11px] text-[#64748b]"
      >
        <Link className="hover:underline" href="/terms">Terms</Link>
        <Link className="hover:underline" href="/privacy-policy">Privacy Policy</Link>
      </nav>
    </div>
  );
}

function RecoveryPasswordField({
  error,
  id,
  label,
  onChange,
  onToggle,
  value,
  visible,
}) {
  return (
    <div>
      <label
        className="mb-1.5 block text-[13px] font-semibold text-[#26364a]"
        htmlFor={id}
      >
        {label}
      </label>
      <div className="relative">
        <input
          autoComplete="new-password"
          className={`${inputClassName} pr-12`}
          id={id}
          onChange={(event) => onChange(event.target.value)}
          type={visible ? "text" : "password"}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <PasswordVisibilityButton onClick={onToggle} visible={visible} />
      </div>
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}
