"use client";

import Image from "next/image";
import { useState } from "react";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Navbar from "./Navbar";

function SocialProof() {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-1 xl:gap-[17.18px]">
      <div aria-label="Over 10,000 customers" className="flex items-center">
        <span className="relative z-20 size-[43px] shrink-0 overflow-hidden rounded-full ring-2 ring-white/20 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]">
          <Image
            src="/images/customer-1.png"
            alt=""
            width={143}
            height={80}
            className="absolute left-0 top-0 h-full w-[179.02%] max-w-none"
          />
        </span>
        <span className="relative z-10 -ml-[13px] size-[43px] shrink-0 overflow-hidden rounded-full ring-2 ring-white/20 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]">
          <Image
            src="/images/customer-2.png"
            alt=""
            width={80}
            height={143}
            className="absolute left-0 top-[-39.51%] h-[179.02%] w-full max-w-none"
          />
        </span>
        <span className="relative -ml-[13px] flex size-[43px] shrink-0 items-center justify-center rounded-full bg-[#0878d1] text-[17.18px] font-bold leading-[25.77px] text-white ring-2 ring-white/20 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]">
          +10k
        </span>
      </div>

      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-1">
          <Image
            src="/images/star.svg"
            alt=""
            width={13}
            height={12}
            className="h-[11.9px] w-[12.53px]"
          />
          <span className="pl-1 text-[17.18px] font-bold leading-[25.77px] text-[#f9f9ff]">
            4.9 / 5
          </span>
        </div>
        <span className="text-[12.885px] leading-[19.327px] text-[#c0c7d4]">
          Trusted by 10,000+ patrons nationwide
        </span>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const selectPreviousSlide = () => {
    setActiveSlide((current) => (current + 2) % 3);
  };
  const selectNextSlide = () => {
    setActiveSlide((current) => (current + 1) % 3);
  };

  return (
    <section
      aria-label="Featured collection"
      className="relative isolate h-[650px] w-full overflow-hidden rounded-b-[50px] bg-[#091b36] shadow-[0_4px_34.8px_rgba(0,0,0,0.58),0_24px_60px_-15px_rgba(9,27,54,0.18)]"
      id="hero"
    >
      <Image
        src="/images/hero-background.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,27,54,0.95)_0%,rgba(9,27,54,0.7)_50%,rgba(9,27,54,0)_100%)]" />

      <Container className="relative z-10 h-full">
        <Navbar />

        <div className="absolute inset-y-[118px] left-0 right-0 flex flex-col justify-center px-4 sm:left-[7%] sm:right-[12%] sm:px-6 md:inset-y-[125px] md:left-[8.55%] md:right-[18%] md:px-8 xl:inset-[125px_34%_59px_5.5%] xl:px-[42.949px]">
          <h1 className="text-[clamp(1.75rem,4.4vw,60.129px)] font-semibold leading-[1.08] tracking-[-1.5032px] text-[#f9f9ff] xl:text-[60.129px]">
            <span className="block whitespace-nowrap">
              Style That{" "}
              <span className="bg-gradient-to-r from-[#62d4ff] via-[#d3e4ff] to-[#0f93a9] bg-clip-text text-transparent">
                Speaks
              </span>
              ,
            </span>
            <span className="block whitespace-nowrap">Elegance That Lasts.</span>
          </h1>

          <p className="mt-[17.18px] max-w-[550px] text-sm leading-[1.55] text-[#c0c7d4] sm:text-base md:text-lg xl:text-[19.327px] xl:leading-[30.065px]">
            Discover bespoke three-piece suits, artisanal sarees, and
            contemporary haute couture curated for festive celebrations
            across Bangladesh.
          </p>

          <div className="mt-[17.18px] flex flex-wrap items-center gap-2 pt-1">
            <Button
              as="a"
              className="!h-auto !rounded-full !bg-gradient-to-b !from-[#11414e] !to-[#0f718c] !px-[25.77px] !py-[12px] !text-[15px] !font-normal !leading-[25.77px] text-white drop-shadow-[0_12.885px_17.18px_rgba(8,120,209,0.28)] xl:!py-[17.18px] xl:!text-[17.18px]"
              href="#shop"
              variant="primary"
            >
              Shop Now
              <Image
                src="/images/shop-arrow.svg"
                alt=""
                width={13}
                height={13}
                className="h-[12.885px] w-[12.885px]"
              />
            </Button>
            <Button
              as="a"
              className="!h-auto !rounded-full !border-0 !bg-white/20 !px-[25.77px] !py-[12px] !text-[15px] !font-normal !leading-[25.77px] !text-[#f9f9ff] !backdrop-blur-[25.77px] hover:!bg-white/30 xl:!py-[17.18px] xl:!text-[17.18px]"
              href="#new-arrivals"
              variant="glass"
            >
              Explore Runway
              <Image
                src="/images/sparkle.svg"
                alt=""
                width={18}
                height={18}
                className="h-[17.7166px] w-[17.7166px]"
              />
            </Button>
          </div>

          <div className="mt-[17.18px]">
            <SocialProof />
          </div>
        </div>
      </Container>

      <Button
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-20 !h-12 !w-12 -translate-y-1/2 !rounded-full !border-0 !bg-white/25 !p-0 !text-white !backdrop-blur-[24px] !shadow-[0_8px_24px_rgba(9,27,54,0.3)] hover:!bg-white/35 max-sm:hidden md:left-[44px]"
        onClick={selectPreviousSlide}
        size="sm"
        variant="glass"
      >
        <Image
          src="/images/arrow-left.svg"
          alt=""
          width={16}
          height={16}
          className="h-4 w-4"
        />
      </Button>
      <Button
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-20 !h-12 !w-12 -translate-y-1/2 !rounded-full !border-0 !bg-white/25 !p-0 !text-white !backdrop-blur-[24px] !shadow-[0_8px_24px_rgba(9,27,54,0.3)] hover:!bg-white/35 max-sm:hidden md:right-[42px]"
        onClick={selectNextSlide}
        size="sm"
        variant="glass"
      >
        <Image
          src="/images/arrow-right.svg"
          alt=""
          width={16}
          height={16}
          className="h-4 w-4"
        />
      </Button>

      <div
        aria-label="Choose slide"
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white/15 px-4 py-1.5 backdrop-blur-[24px]"
        role="group"
      >
        {[0, 1, 2].map((slide) => (
          <button
            aria-label={`Go to slide ${slide + 1}`}
            aria-pressed={activeSlide === slide}
            className={`h-2 rounded-full transition-all ${
              activeSlide === slide ? "w-8 bg-[#f9f9ff]" : "w-2 bg-white/40"
            }`}
            key={slide}
            onClick={() => setActiveSlide(slide)}
            type="button"
          />
        ))}
      </div>
    </section>
  );
}
