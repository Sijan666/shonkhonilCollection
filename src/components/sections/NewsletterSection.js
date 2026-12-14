"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  FaCheck,
  FaEnvelope,
  FaLongArrowAltRight,
  FaTimes,
} from "react-icons/fa";
import Button from "../ui/Button";
import Container from "../ui/Container";
import inter from "../ui/inter";
import { newsletterEmailSchema } from "./newsletterSchema";

const NEWSLETTER_STORAGE_KEY = "shonkhonil-newsletter";

function NewsletterIcon({ type }) {
  if (type === "mail") {
    return (
      <FaEnvelope
        aria-hidden="true"
        className="size-3.75 shrink-0"
      />
    );
  }

  if (type === "check") {
    return (
      <FaCheck
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 text-[#62d4ff]"
      />
    );
  }

  return (
    <FaLongArrowAltRight
      aria-hidden="true"
      className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
    />
  );
}

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState({
    message: "",
    status: "",
    subscribedEmail: "",
  });
  const [buttonPhase, setButtonPhase] = useState("idle");

  const submitTimerRef = useRef(null);
  const resetTimerRef = useRef(null);
  const mobileEmailId = useId();
  const desktopEmailId = useId();
  const mobileFeedbackId = useId();
  const desktopFeedbackId = useId();

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) {
        window.clearTimeout(submitTimerRef.current);
      }
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  function scheduleButtonReset() {
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setButtonPhase("idle");
    }, 3000);
  }

  function handleSubscription(event) {
    event.preventDefault();
    if (buttonPhase === "submitting") {
      return;
    }

    const trimmedEmail = email.trim();
    const result = newsletterEmailSchema.safeParse(trimmedEmail);

    if (!result.success) {
      setFeedback({
        message:
          result.error.issues[0]?.message ||
          "Please enter a valid email address.",
        status: "error",
        subscribedEmail: "",
      });
      return;
    }

    const normalizedEmail = result.data.toLowerCase();
    setButtonPhase("submitting");

    if (submitTimerRef.current) {
      window.clearTimeout(submitTimerRef.current);
    }

    submitTimerRef.current = window.setTimeout(() => {
      try {
        const rawStorage = window.localStorage.getItem(NEWSLETTER_STORAGE_KEY);
        const parsedStorage = rawStorage ? JSON.parse(rawStorage) : [];
        const subscriptions = Array.isArray(parsedStorage) ? parsedStorage : [];

        const alreadySubscribed = subscriptions.some(
          (savedEmail) =>
            String(savedEmail).trim().toLowerCase() === normalizedEmail,
        );

        if (alreadySubscribed) {
          setButtonPhase("idle");
          setFeedback({
            message: "This email is already enrolled in our Private Society.",
            status: "error",
            subscribedEmail: "",
          });
          return;
        }

        window.localStorage.setItem(
          NEWSLETTER_STORAGE_KEY,
          JSON.stringify([...subscriptions, normalizedEmail]),
        );

        setEmail("");
        setButtonPhase("confirmed");
        setFeedback({
          message:
            "Your private invitation has been reserved. Welcome to the Shonkhonil Inner Circle.",
          status: "success",
          subscribedEmail: normalizedEmail,
        });
        scheduleButtonReset();
      } catch {
        setButtonPhase("idle");
        setFeedback({
          message: "Unable to process your request right now. Please try again.",
          status: "error",
          subscribedEmail: "",
        });
      }
    }, 400);
  }

  function handleEmailChange(value) {
    setEmail(value);
    if (feedback.status === "error") {
      setFeedback({ message: "", status: "", subscribedEmail: "" });
    }
  }

  function clearFeedback() {
    setFeedback({ message: "", status: "", subscribedEmail: "" });
  }

  const hasError = feedback.status === "error";

  return (
    <>
      {/* Mobile Layout (< 768px) */}
      <section
        className="flex w-full flex-col items-start bg-white px-3.5 py-6 md:hidden"
        id="newsletter-mobile"
      >
        <div className="flex w-full flex-col items-start gap-1.5 rounded-2xl border border-[rgba(19,78,74,0.5)] bg-linear-to-r from-[#0b151f] via-[#0f222f] to-[#0b151f] p-5.25 shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]">
          <p className="w-full wrap-break-word text-center text-[11px] font-semibold uppercase leading-4 tracking-[0.9px] text-[#2dd4bf]">
            PRIVATE CLIENT SOCIETY
          </p>

          <h2 className="w-full wrap-break-word text-center text-[20px] font-bold leading-7 text-white">
            Stay in the Style Loop
          </h2>

          <p className="w-full wrap-break-word text-center text-[14px] font-normal leading-5.5 text-[#e2e8f0]">
            Get exclusive VIP previews, seasonal lookbooks, and early access
            discount codes delivered directly to your inbox.
          </p>

          <form
            className="flex w-full flex-col items-start gap-2.5 pt-3"
            noValidate
            onSubmit={handleSubscription}
          >
            <label className="w-full min-w-0" htmlFor={mobileEmailId}>
              <span className="sr-only">Email address</span>
              <input
                aria-describedby={
                  feedback.message ? mobileFeedbackId : undefined
                }
                aria-invalid={hasError}
                autoComplete="email"
                className={`w-full rounded-xl border bg-[rgba(255,255,255,0.1)] px-3.5 py-2.5 text-[14px] font-normal leading-normal text-white transition-colors duration-300 placeholder:text-white/75 focus-visible:outline-2 focus-visible:outline-[#2dd4bf] ${
                  hasError
                    ? "border-rose-400/80"
                    : "border-[rgba(255,255,255,0.2)]"
                }`}
                id={mobileEmailId}
                onChange={(event) => handleEmailChange(event.target.value)}
                placeholder="Enter your email address..."
                type="email"
                value={email}
              />
            </label>

            <button
              className={`group relative flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl py-2.5 text-[13px] font-semibold uppercase leading-4 tracking-[0.8px] text-white transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed ${
                buttonPhase === "confirmed"
                  ? "border border-[#62d4ff]/45 bg-[#112d42] shadow-[0_0_20px_rgba(98,212,255,0.2)]"
                  : buttonPhase === "submitting"
                    ? "bg-[#0c4a5d]"
                    : "bg-[#0f5c73] hover:bg-[#0c4a5d]"
              }`}
              disabled={buttonPhase === "submitting"}
              type="submit"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/30 to-transparent transition-all duration-700 ${
                  buttonPhase === "submitting"
                    ? "left-[140%]"
                    : "-left-full group-hover:left-[150%]"
                }`}
              />
              <span className="relative z-10">
                {buttonPhase === "submitting"
                  ? "CONFIRMING..."
                  : buttonPhase === "confirmed"
                    ? "INVITATION CONFIRMED"
                    : "SUBSCRIBE"}
              </span>
              {buttonPhase !== "submitting" && (
                <span className="relative z-10">
                  <NewsletterIcon
                    type={buttonPhase === "confirmed" ? "check" : "arrow"}
                  />
                </span>
              )}
            </button>

            <SubscriptionFeedback
              feedback={feedback}
              id={mobileFeedbackId}
              onDismiss={clearFeedback}
            />
          </form>
        </div>
      </section>

      {/* Tablet & Desktop Layout (>= 768px) */}
      <Container
        as="section"
        className={`${inter} mb-9 hidden px-3! pt-2 sm:mb-14 sm:px-4! md:block lg:px-0!`}
        id="newsletter"
      >
        <div className="relative isolate overflow-hidden rounded-4xl bg-[#183a4f] px-4 py-12 shadow-[0_20px_45px_rgba(9,27,54,0.18)] sm:rounded-[40px] sm:px-8 lg:px-52">
          <div className="pointer-events-none absolute -right-20 -bottom-20 size-80 rounded-full bg-[rgba(8,120,209,0.2)] blur-[90px]" />
          <div className="pointer-events-none absolute -top-20 -left-20 size-80 rounded-full bg-[rgba(0,140,255,0.2)] blur-[90px]" />

          <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center gap-4">
            <span className="rounded-full bg-[rgba(255,255,255,0.1)] px-4 py-1 text-center text-[12px] font-bold uppercase leading-4 tracking-[1.2px] text-[#62d4ff] backdrop-blur-md">
              Private Client Society
            </span>

            <div className="flex w-full flex-col items-center gap-1">
              <h2 className="text-center text-[clamp(28px,3.3vw,40px)] font-bold leading-[1.2] text-[#f9f9ff]">
                Stay in the Style Loop
              </h2>
              <p className="max-w-xl text-center text-[16px] leading-6 text-[#c0c7d4]">
                Get exclusive VIP previews, seasonal lookbooks, and early access
                discount codes delivered directly to your inbox.
              </p>
            </div>

            <form
              className="flex w-full max-w-lg flex-col gap-3 pt-1"
              noValidate
              onSubmit={handleSubscription}
            >
              <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                <label className="relative min-w-0 flex-1" htmlFor={desktopEmailId}>
                  <span className="sr-only">Email address</span>
                  <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[#c0c7d4]">
                    <NewsletterIcon type="mail" />
                  </span>
                  <input
                    aria-describedby={
                      feedback.message ? desktopFeedbackId : undefined
                    }
                    aria-invalid={hasError}
                    autoComplete="email"
                    className={`h-13 w-full rounded-full border bg-[rgba(255,255,255,0.1)] py-4 pr-4 pl-11 text-[14px] leading-5 text-white backdrop-blur-md transition-all duration-300 placeholder:text-[#d6e3ff] focus-visible:outline-2 focus-visible:outline-[#62d4ff] ${
                      hasError ? "border-rose-400/80" : "border-transparent"
                    }`}
                    id={desktopEmailId}
                    onChange={(event) => handleEmailChange(event.target.value)}
                    placeholder="Enter your email address..."
                    type="email"
                    value={email}
                  />
                </label>

                <Button
                  className={`group relative! h-auto! w-full! cursor-pointer overflow-hidden rounded-full! px-6! py-4! text-[16px]! font-semibold! leading-6! text-white! transition-all! duration-500! focus-visible:outline-2! focus-visible:outline-offset-2! focus-visible:outline-white! disabled:cursor-not-allowed! sm:w-auto! ${
                    buttonPhase === "confirmed"
                      ? "border! border-[#62d4ff]/45! bg-[#112d42]! shadow-[0_0_24px_rgba(98,212,255,0.22)]!"
                      : "bg-linear-to-r! from-[#0f5c73]! to-[#115e75]! hover:from-[#0c4a5d]! hover:to-[#0f5c73]! shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]!"
                  }`}
                  disabled={buttonPhase === "submitting"}
                  size="lg"
                  type="submit"
                  variant="primary"
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/30 to-transparent transition-all duration-700 ${
                      buttonPhase === "submitting"
                        ? "left-[140%]"
                        : "-left-full group-hover:left-[150%]"
                    }`}
                  />
                  <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
                    {buttonPhase === "submitting"
                      ? "Confirming..."
                      : buttonPhase === "confirmed"
                        ? "Confirmed"
                        : "Subscribe"}
                    {buttonPhase !== "submitting" && (
                      <NewsletterIcon
                        type={buttonPhase === "confirmed" ? "check" : "arrow"}
                      />
                    )}
                  </span>
                </Button>
              </div>

              <SubscriptionFeedback
                feedback={feedback}
                id={desktopFeedbackId}
                onDismiss={clearFeedback}
              />
            </form>
          </div>
        </div>
      </Container>
    </>
  );
}

function SubscriptionFeedback({ feedback, id, onDismiss }) {
  if (!feedback.message) {
    return null;
  }

  if (feedback.status === "success") {
    return (
      <div
        aria-live="polite"
        className="relative mt-2 w-full pt-3 text-left transition-all duration-500"
        id={id}
        role="status"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#62d4ff]/60 to-transparent"
        />

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className="text-[11px] font-semibold uppercase tracking-[1.6px] text-[#62d4ff]">
                Private Society Confirmed
              </span>
              {feedback.subscribedEmail && (
                <span className="truncate text-[11.5px] font-normal tracking-wide text-[#cbd5e1]/85">
                  — {feedback.subscribedEmail}
                </span>
              )}
            </div>

            <p className="text-[13px] font-light leading-5 tracking-[0.2px] text-[#f1f5f9]">
              {feedback.message}
            </p>
          </div>

          <button
            aria-label="Dismiss confirmation"
            className="mt-0.5 shrink-0 cursor-pointer p-1 text-[#94a3b8] transition-colors duration-200 hover:text-white"
            onClick={onDismiss}
            type="button"
          >
            <FaTimes aria-hidden="true" className="size-3" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-live="polite"
      className="mt-1 flex w-full items-center justify-between gap-3 rounded-r-lg border-l-2 border-rose-400 bg-rose-500/12 px-3.5 py-2 text-rose-200 backdrop-blur-md transition-all duration-300"
      id={id}
      role="alert"
    >
      <p className="text-[12.5px] font-normal leading-4.5 tracking-[0.2px] text-rose-200">
        {feedback.message}
      </p>

      <button
        aria-label="Dismiss notice"
        className="shrink-0 cursor-pointer p-0.5 text-rose-200/75 transition-colors duration-200 hover:text-white"
        onClick={onDismiss}
        type="button"
      >
        <FaTimes aria-hidden="true" className="size-3" />
      </button>
    </div>
  );
}