"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "../ui/Button";
import Container from "../ui/Container";

const slides = [
  {
    image: "/images/hero-background.png",
    line1Prefix: "Style That ",
    line1Accent: "Speaks",
    line1Suffix: ",",
    line2: "Elegance That Lasts.",
    subtitle:
      "Discover bespoke three-piece suits, artisanal sarees, and contemporary haute couture curated for festive celebrations across Bangladesh.",
    primaryCta: { label: "Shop Now", href: "/shop" },
    secondaryCta: { label: "Explore Runway", href: "/new-arrivals" },
  },
  {
    image: "/images/sections/collection-editorial.png",
    line1Prefix: "Heirloom ",
    line1Accent: "Jamdani",
    line1Suffix: ",",
    line2: "Woven For Royalty.",
    subtitle:
      "Handloom-crafted Dhaka muslin and silk ensembles finished with intricate zari work for weddings, receptions, and timeless soirées.",
    primaryCta: { label: "Shop Sarees", href: "/shop" },
    secondaryCta: { label: "View Editorial", href: "/about" },
  },
  {
    image: "/images/sections/promo-banner.png",
    line1Prefix: "Festive ",
    line1Accent: "Couture",
    line1Suffix: ",",
    line2: "Tailored To Perfection.",
    subtitle:
      "Limited-edition three-piece silhouettes and contemporary eveningwear engineered for effortless grace and modern luxury.",
    primaryCta: { label: "Shop New Arrivals", href: "/new-arrivals" },
    secondaryCta: { label: "Privilege Offers", href: "/offers" },
  },
];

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
            style={{ width: "auto", height: "auto" }}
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
  const currentSlide = slides[activeSlide];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeSlide]);

  const selectPreviousSlide = () => {
    setActiveSlide((current) => (current + slides.length - 1) % slides.length);
  };
  const selectNextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  return (
    <section
      aria-label="Featured collection"
      className="relative isolate overflow-hidden rounded-b-[30px] bg-[#091b36] pb-10 pt-[130px] shadow-[0_4px_34.8px_rgba(0,0,0,0.58),0_24px_60px_-15px_rgba(9,27,54,0.18)] md:h-[650px] md:rounded-b-[50px] md:py-0"
      id="hero"
    >
      {slides.map((slide, index) => (
        <Image
          key={slide.image}
          src={slide.image}
          alt=""
          fill
          priority={index === 0}
          sizes="100vw"
          className={`object-cover object-center transition-opacity duration-700 ease-in-out ${
            activeSlide === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(246.86deg,rgba(9,16,22,0.68)_56.35%,rgba(9,16,22,0.68)_75.79%,rgba(9,16,22,0.88)_89.17%)] md:bg-[linear-gradient(90deg,rgba(9,27,54,0.95)_0%,rgba(9,27,54,0.7)_50%,rgba(9,27,54,0)_100%)]" />

      {/* Mobile Hero Content (< 768px) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[448px] flex-col items-center gap-[11.3px] px-4 text-center md:hidden">
        <h1 className="text-[30px] font-semibold leading-[37.5px] tracking-[-0.75px] text-white">
          <span className="block">
            {currentSlide.line1Prefix}
            <span className="font-normal italic text-[#2dd4bf] underline decoration-[#0d9488]/40 decoration-[3px] decoration-wavy underline-offset-4">
              {currentSlide.line1Accent}
            </span>
            {currentSlide.line1Suffix}
          </span>
          <span className="block">{currentSlide.line2}</span>
        </h1>

        <p className="px-2 text-[12px] leading-[19.5px] text-[#cbd5e1]/90">
          {currentSlide.subtitle}
        </p>

        <div className="flex w-full flex-wrap items-center justify-center gap-3 py-[12.7px]">
          <Button
            as="a"
            className="!h-auto !min-w-[136px] !max-w-[172px] !flex-1 !rounded-full !bg-[#0d6970] !px-4 !py-[10px] !text-[12px] !font-semibold !leading-4 !tracking-[0.3px] text-white !shadow-[0_4px_6px_-1px_#042f2e,0_2px_4px_-2px_#042f2e]"
            href={currentSlide.primaryCta.href}
            variant="primary"
          >
            {currentSlide.primaryCta.label}
            <Image
              src="/images/shop-arrow.svg"
              alt=""
              width={10}
              height={10}
              className="h-[10px] w-[10px] shrink-0 object-contain"
              style={{ width: "auto", height: "auto" }}
            />
          </Button>
          <Button
            as="a"
            className="!h-auto !min-w-[136px] !max-w-[174px] !flex-1 !rounded-full !border !border-white/20 !bg-white/10 !px-[17px] !py-[11px] !text-[12px] !font-medium !leading-4 !tracking-[0.3px] !text-white !backdrop-blur-[4px] hover:!bg-white/20"
            href={currentSlide.secondaryCta.href}
            variant="glass"
          >
            {currentSlide.secondaryCta.label}
            <Image
              src="/images/sparkle.svg"
              alt=""
              width={11}
              height={11}
              className="h-[11px] w-[11px] shrink-0 object-contain"
              style={{ width: "auto", height: "auto" }}
            />
          </Button>
        </div>

        <div className="flex items-center gap-[10px] rounded-full border border-white/10 bg-black/40 px-[15px] py-[7px] shadow-[inset_0_2px_4px_0_rgba(0,0,0,0.05)]">
          <div aria-label="Over 10,000 customers" className="flex items-center">
            <span className="relative z-20 -mr-[6px] size-5 shrink-0 overflow-hidden rounded-full border border-[#14b8a6]">
              <Image
                src="/images/customer-1.png"
                alt=""
                width={40}
                height={24}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="relative z-10 -mr-[6px] size-5 shrink-0 overflow-hidden rounded-full border border-[#14b8a6]">
              <Image
                src="/images/customer-2.png"
                alt=""
                width={24}
                height={40}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="relative z-0 flex h-5 min-w-[21px] shrink-0 items-center justify-center rounded-full border border-[#14b8a6] bg-[#115e59] px-1 text-[8px] font-bold leading-3 text-[#99f6e4]">
              +10k
            </span>
          </div>

          <div className="flex flex-col items-start gap-[0.5px] text-left">
            <div className="flex items-center gap-1">
              <Image
                src="/images/star.svg"
                alt=""
                width={9}
                height={9}
                className="h-[9px] w-[9px] shrink-0 object-contain"
                style={{ width: "auto", height: "auto" }}
              />
              <span className="text-[10px] font-bold leading-[12.5px] text-white">
                4.9/5
              </span>
            </div>
            <span className="text-[9px] leading-[11.25px] text-[#94a3b8]">
              Trusted by 10,000+ patrons
            </span>
          </div>
        </div>

        <div
          aria-label="Choose slide"
          className="flex w-full items-center justify-center gap-[6px] pt-[8.7px]"
          role="group"
        >
          {[0, 1, 2].map((slide) => (
            <button
              aria-label={`Go to slide ${slide + 1}`}
              aria-pressed={activeSlide === slide}
              className={`h-[6px] rounded-full transition-all ${
                activeSlide === slide
                  ? "w-5 bg-[#2796b4]"
                  : "w-[6px] bg-white/30"
              }`}
              key={slide}
              onClick={() => setActiveSlide(slide)}
              type="button"
            />
          ))}
        </div>
      </div>

      {/* Tablet & Desktop Hero Content (>= 768px) */}
      <Container className="relative z-10 hidden h-full md:block">
        <div className="absolute inset-y-[118px] left-0 right-0 flex flex-col justify-center px-4 sm:left-[7%] sm:right-[12%] sm:px-6 md:inset-y-[125px] md:left-[8.55%] md:right-[18%] md:px-8 xl:inset-[125px_34%_59px_5.5%] xl:px-[42.949px]">
          <h1 className="text-[clamp(1.625rem,4.4vw,60.129px)] font-semibold leading-[1.08] tracking-[-1.5032px] text-[#f9f9ff] xl:text-[60.129px]">
            <span className="block sm:whitespace-nowrap">
              {currentSlide.line1Prefix}
              <span className="bg-gradient-to-r from-[#62d4ff] via-[#d3e4ff] to-[#0f93a9] bg-clip-text text-transparent">
                {currentSlide.line1Accent}
              </span>
              {currentSlide.line1Suffix}
            </span>
            <span className="block sm:whitespace-nowrap">{currentSlide.line2}</span>
          </h1>

          <p className="mt-[17.18px] max-w-[550px] text-sm leading-[1.55] text-[#c0c7d4] sm:text-base md:text-lg xl:text-[19.327px] xl:leading-[30.065px]">
            {currentSlide.subtitle}
          </p>

          <div className="mt-[17.18px] flex flex-wrap items-center gap-2 pt-1">
            <Button
              as="a"
              className="!h-auto !rounded-full !bg-gradient-to-b !from-[#11414e] !to-[#0f718c] !px-[25.77px] !py-[12px] !text-[15px] !font-normal !leading-[25.77px] text-white drop-shadow-[0_12.885px_17.18px_rgba(8,120,209,0.28)] xl:!py-[17.18px] xl:!text-[17.18px]"
              href={currentSlide.primaryCta.href}
              variant="primary"
            >
              {currentSlide.primaryCta.label}
              <Image
                src="/images/shop-arrow.svg"
                alt=""
                width={13}
                height={13}
                className="h-[12.885px] w-[12.885px]"
                style={{ width: "auto", height: "auto" }}
              />
            </Button>
            <Button
              as="a"
              className="!h-auto !rounded-full !border-0 !bg-white/20 !px-[25.77px] !py-[12px] !text-[15px] !font-normal !leading-[25.77px] !text-[#f9f9ff] !backdrop-blur-[25.77px] hover:!bg-white/30 xl:!py-[17.18px] xl:!text-[17.18px]"
              href={currentSlide.secondaryCta.href}
              variant="glass"
            >
              {currentSlide.secondaryCta.label}
              <Image
                src="/images/sparkle.svg"
                alt=""
                width={18}
                height={18}
                className="h-[17.7166px] w-[17.7166px]"
                style={{ width: "auto", height: "auto" }}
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
          style={{ width: "auto", height: "auto" }}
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
          style={{ width: "auto", height: "auto" }}
        />
      </Button>

      <div
        aria-label="Choose slide"
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-1 rounded-full bg-white/15 px-4 py-1.5 backdrop-blur-[24px] md:flex"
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
