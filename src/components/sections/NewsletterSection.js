"use client";

import { useState } from "react";
import Button from "../ui/Button";
import Container from "../ui/Container";
import inter from "../ui/inter";
import { newsletterEmailSchema } from "./newsletterSchema";

const NEWSLETTER_STORAGE_KEY = "shonkhonil-newsletter";

function NewsletterIcon({ type }) {
  if (type === "mail") {
    return (
      <svg
        aria-hidden="true"
        className="size-[15px] shrink-0"
        fill="none"
        viewBox="0 0 20 16"
      >
        <path
          d="M2 2h16v12H2zM2.5 3l7.5 6 7.5-6"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="size-3 shrink-0"
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        d="M2 8h11m0 0L8 3m5 5-5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState({ message: "", status: "" });

  function handleSubscription(event) {
    event.preventDefault();
    const result = newsletterEmailSchema.safeParse(email);

    if (!result.success) {
      setFeedback({
        message: result.error.issues[0]?.message || "Enter a valid email address.",
        status: "error",
      });
      return;
    }

    const normalizedEmail = result.data.toLowerCase();

    try {
      const savedEmails = JSON.parse(
        window.localStorage.getItem(NEWSLETTER_STORAGE_KEY) || "[]",
      );
      const subscriptions = Array.isArray(savedEmails) ? savedEmails : [];
      const alreadySubscribed = subscriptions.some(
        (savedEmail) =>
          String(savedEmail).trim().toLowerCase() === normalizedEmail,
      );

      if (alreadySubscribed) {
        setFeedback({
          message: "This email address is already subscribed.",
          status: "error",
        });
        return;
      }

      window.localStorage.setItem(
        NEWSLETTER_STORAGE_KEY,
        JSON.stringify([...subscriptions, normalizedEmail]),
      );
      setEmail("");
      setFeedback({
        message: "Thank you for joining our mailing list.",
        status: "success",
      });
    } catch {
      setFeedback({
        message: "Your subscription could not be saved. Please try again.",
        status: "error",
      });
    }
  }

  function handleEmailChange(value) {
    setEmail(value);
    if (feedback.status === "error") {
      setFeedback({ message: "", status: "" });
    }
  }

  return (
    <>
      {/* Mobile Layout (< 768px) */}
      <section
        className="flex w-full flex-col items-start bg-white px-[14px] py-[24px] md:hidden"
        id="newsletter-mobile"
      >
        <div className="flex w-full flex-col items-start gap-[3.3px] rounded-[16px] border border-[rgba(19,78,74,0.5)] bg-gradient-to-r from-[#0b151f] via-[#0f222f] to-[#0b151f] p-[21px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]">
          <p className="w-full break-words text-center text-[9px] font-semibold uppercase leading-[13.5px] tracking-[0.9px] text-[#2dd4bf]">
            PRIVATE CLIENT SOCIETY
          </p>

          <h2 className="w-full break-words pt-[0.7px] text-center text-[18px] font-bold leading-[28px] text-white">
            Stay in the Style Loop
          </h2>

          <p className="w-full break-words pb-[0.75px] text-center text-[11px] font-light leading-[16.5px] text-[#cbd5e1]">
            Get exclusive VIP previews, seasonal lookbooks, and early access
            discount codes delivered directly to your inbox.
          </p>

          <form
            className="flex w-full flex-col items-start gap-[8px] pt-[12.7px]"
            noValidate
            onSubmit={handleSubscription}
          >
            <label className="w-full min-w-0">
              <span className="sr-only">Email address</span>
              <input
                autoComplete="email"
                className="w-full rounded-[12px] border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.1)] px-[13px] pt-[9px] pb-[10px] text-[12px] font-normal leading-normal text-white placeholder:text-[rgba(255,255,255,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2dd4bf]"
                placeholder="Enter your email address..."
                onChange={(event) => handleEmailChange(event.target.value)}
                value={email}
                type="email"
              />
            </label>

            <button
              className="flex w-full items-center justify-center gap-[4px] rounded-[12px] bg-[#2896b4] py-[8px] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.6px] text-white"
              type="submit"
            >
              <span>SUBSCRIBE</span>
              <NewsletterIcon type="arrow" />
            </button>
            <SubscriptionFeedback feedback={feedback} />
          </form>
        </div>
      </section>

      {/* Tablet & Desktop Layout (>= 768px) */}
      <Container
        as="section"
        className={`${inter} hidden pt-2 !px-3 sm:!px-4 md:block lg:!px-0 mb-[36px] sm:mb-[56px]`}
        id="newsletter"
      >
      <div className="relative isolate overflow-hidden rounded-[32px] bg-[#183a4f] px-4 py-10 shadow-[0_20px_45px_rgba(9,27,54,0.18)] sm:rounded-[40px] sm:px-8 lg:px-[208px]">
        <div className="pointer-events-none absolute right-[-80px] bottom-[-80px] size-[320px] rounded-full bg-[rgba(8,120,209,0.2)] blur-[90px]" />
        <div className="pointer-events-none absolute top-[-80px] left-[-80px] size-[320px] rounded-full bg-[rgba(0,140,255,0.2)] blur-[90px]" />

        <div className="relative mx-auto flex w-full max-w-[768px] flex-col items-center gap-4 pt-0.5">
          <span className="rounded-full bg-[rgba(255,255,255,0.1)] px-4 py-1 text-center text-[12px] font-bold leading-4 tracking-[1.2px] text-[#62d4ff] uppercase backdrop-blur-[12px]">
            Private Client Society
          </span>

          <div className="flex w-full flex-col items-center gap-1">
            <h2 className="text-center text-[clamp(28px,3.3vw,40px)] font-bold leading-[1.2] text-[#f9f9ff]">
              Stay in the Style Loop
            </h2>
            <p className="max-w-[576px] text-center text-[16px] leading-6 text-[#c0c7d4]">
              Get exclusive VIP previews, seasonal lookbooks, and early access
              discount codes delivered directly to your inbox.
            </p>
          </div>

          <form
            className="flex w-full max-w-[512px] flex-col items-stretch justify-center gap-3 pt-1 sm:flex-row sm:items-center sm:gap-5"
            noValidate
            onSubmit={handleSubscription}
          >
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">Email address</span>
              <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[#c0c7d4]">
                <NewsletterIcon type="mail" />
              </span>
              <input
                autoComplete="email"
                className="h-[52px] w-full rounded-full bg-[rgba(255,255,255,0.1)] py-4 pr-4 pl-11 text-[14px] leading-5 text-white placeholder:text-[#d6e3ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#62d4ff] backdrop-blur-[12px]"
                placeholder="Enter your email address..."
                onChange={(event) => handleEmailChange(event.target.value)}
                value={email}
                type="email"
              />
            </label>

            <Button
              variant="primary"
              size="lg"
              type="submit"
              className="!h-auto !w-full !rounded-full !bg-gradient-to-r !from-[#0878d1] !to-[#62d4ff] !px-6 !py-4 !text-[18px] !font-semibold !leading-6 !text-white !shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] sm:!w-auto"
            >
              Subscribe
              <NewsletterIcon type="arrow" />
            </Button>
            <SubscriptionFeedback feedback={feedback} />
          </form>

          <div aria-hidden="true" className="h-4 w-full" />
        </div>
      </div>
      </Container>
    </>
  );
}

function SubscriptionFeedback({ feedback }) {
  if (!feedback.message) {
    return null;
  }

  const feedbackColor =
    feedback.status === "success" ? "text-[#a7f3d0]" : "text-[#fecaca]";

  return (
    <p
      aria-live="polite"
      className={`w-full text-[11px] leading-4 ${feedbackColor}`}
    >
      {feedback.message}
    </p>
  );
}
