"use client";

import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";

export default function EarlyAccessConciergeStrip() {
  const [contactInput, setContactInput] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleJoin = (e) => {
    e.preventDefault();
    if (!contactInput.trim() || contactInput.trim().length < 5) {
      setError("Please enter a valid email address or BD WhatsApp number.");
      return;
    }
    setError("");
    setSubscribed(true);
  };

  return (
    <div className="relative isolate overflow-hidden rounded-[24px] border border-[#e2e8f0] bg-[#f8fafc] p-5 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="flex min-w-0 flex-col gap-2 lg:col-span-6">
          <span className="w-fit rounded-full bg-[#e6f7fc] px-3 py-1 text-[11px] font-bold tracking-[0.9px] text-[#0f5b78] uppercase">
            Early Access &amp; Restock Alerts
          </span>
          <h2 className="break-words text-[20px] font-bold leading-snug text-[#091b36] sm:text-[26px]">
            Never Miss a Limited Loom Release
          </h2>
          <p className="break-words text-[13px] leading-6 text-[#475569] sm:text-[14px]">
            Receive private previews 24 hours before public drops and instant
            notifications when sold-out Jamdani weaves return to our Banani
            atelier.
          </p>
        </div>

        <div className="flex min-w-0 flex-col gap-3 lg:col-span-6">
          {subscribed ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-[#2796b4]/30 bg-white p-4 shadow-[0_6px_20px_rgba(9,27,54,0.05)] sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-[14px] font-bold text-[#091b36]">
                  You’re on the Early Drop List
                </p>
                <p className="break-all text-[12px] text-[#64748b]">
                  Alerts will be sent to {contactInput}.
                </p>
              </div>
              <Button
                as={Link}
                className="!h-10 shrink-0 !rounded-full !bg-[#091b36] !px-5 !text-[12px] !font-semibold !text-white hover:!bg-[#14305a]"
                href="/shop"
              >
                Browse Full Shop
              </Button>
            </div>
          ) : (
            <form className="flex flex-col gap-2" noValidate onSubmit={handleJoin}>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  aria-label="Email or WhatsApp number for early drop alerts"
                  className="h-11 min-w-0 flex-1 rounded-full border border-[#cbd5e1] bg-white px-4 text-[13px] text-[#091b36] outline-none transition-colors placeholder:text-[#94a3b8] focus:border-[#2796b4]"
                  onChange={(e) => {
                    setContactInput(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Email or WhatsApp (+880 17XX-XXXXXX)"
                  type="text"
                  value={contactInput}
                />
                <Button
                  className="!h-11 shrink-0 !rounded-full !bg-[linear-gradient(109.65deg,#2796b4_11.68%,#01c0fb_95.23%)] !px-6 !text-[13px] !font-semibold !text-white shadow-[0_6px_18px_rgba(8,120,209,0.25)] hover:!opacity-95"
                  type="submit"
                >
                  Notify Me
                </Button>
              </div>
              {error && (
                <p className="px-2 text-[11px] font-medium text-[#be123c]">
                  {error}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1 text-[12px] text-[#64748b]">
                <span>No spam — only capsule drops &amp; restocks.</span>
                <Link
                  className="font-semibold text-[#2796b4] transition-colors hover:text-[#091b36]"
                  href="/shop"
                >
                  Explore Full Catalog →
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
