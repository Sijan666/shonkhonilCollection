"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";

const INITIAL_COUNTDOWN = { days: "04", hrs: "14", mins: "35" };

export default function FestiveOfferSpotlight() {
  const [countdown, setCountdown] = useState(INITIAL_COUNTDOWN);

  useEffect(() => {
    const targetTime = Date.now() + (4 * 24 * 60 + 14 * 60 + 35) * 60 * 1000;

    const updateTimer = () => {
      const diff = Math.max(0, targetTime - Date.now());
      const totalMinutes = Math.floor(diff / 60000);
      const days = Math.floor(totalMinutes / (24 * 60));
      const hrs = Math.floor((totalMinutes % (24 * 60)) / 60);
      const mins = totalMinutes % 60;

      setCountdown({
        days: String(days).padStart(2, "0"),
        hrs: String(hrs).padStart(2, "0"),
        mins: String(mins).padStart(2, "0"),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 30000);
    return () => clearInterval(interval);
  }, []);

  const timerUnits = [
    { label: "Days", value: countdown.days },
    { label: "Hrs", value: countdown.hrs },
    { label: "Mins", value: countdown.mins },
  ];

  return (
    <div className="relative isolate overflow-hidden rounded-[24px] border border-[#091b36]/10 bg-[#091b36] text-white shadow-[0_16px_40px_-12px_rgba(9,27,54,0.28)] md:rounded-[30px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-[#2796b4]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-[#01c0fb]/15 blur-3xl"
      />

      <div className="relative grid grid-cols-1 items-center gap-6 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#2796b4] px-3 py-1 text-[11px] font-bold tracking-[0.9px] text-white uppercase">
              Limited-Time Edit
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#62d4ff]">
              Banani Atelier &amp; Online
            </span>
          </div>

          <h2 className="break-words text-[24px] font-bold leading-[1.2] tracking-[-0.4px] text-white sm:text-[32px] lg:text-[36px]">
            Up to 25% Off Festive Jamdani &amp; Lawn Edits
          </h2>

          <p className="max-w-xl break-words text-[13px] leading-6 text-[#cbd5e1] sm:text-[15px]">
            Celebrate the season with handwoven Dhakai Jamdani sarees, airy
            pure lawn three-pieces, and zardozi-accented couture—curated with
            exclusive privilege savings.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {timerUnits.map((unit, index) => (
              <div className="flex items-center gap-2.5" key={unit.label}>
                <div className="flex min-w-[58px] flex-col items-center rounded-xl border border-white/15 bg-white/10 px-3 py-2 backdrop-blur-md">
                  <span className="text-[18px] font-bold leading-none text-white sm:text-[20px]">
                    {unit.value}
                  </span>
                  <span className="mt-1 text-[10px] font-semibold tracking-[0.8px] text-[#62d4ff] uppercase">
                    {unit.label}
                  </span>
                </div>
                {index < timerUnits.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-[16px] font-bold text-[#62d4ff]"
                  >
                    :
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              as={Link}
              className="!h-11 !rounded-full !bg-[linear-gradient(109.65deg,#2796b4_11.68%,#01c0fb_95.23%)] !px-7 !text-[13px] !font-semibold !text-white shadow-[0_6px_18px_rgba(8,120,209,0.28)] hover:!opacity-95"
              href="/shop"
            >
              Shop Festive Edit
            </Button>
            <a
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 text-[13px] font-semibold text-white transition-colors hover:bg-white/20"
              href="/offers#discounted-deals"
            >
              Browse Deals Below
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0f222f] shadow-[0_20px_45px_rgba(0,0,0,0.35)]">
            <Image
              src="/images/sections/promo-banner.png"
              alt="Shonkhonil Festive Jamdani & Lawn seasonal edit"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 460px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
