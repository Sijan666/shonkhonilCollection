"use client";

import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { FaLongArrowAltLeft, FaLongArrowAltRight } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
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
        <span className="relative z-20 size-10.75 shrink-0 overflow-hidden rounded-full ring-2 ring-white/20 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]">
          <Image
            src="/images/customer-1.png"
            alt=""
            width={143}
            height={80}
            className="absolute left-0 top-0 h-full w-[179.02%] max-w-none"
          />
        </span>
        <span className="relative z-10 -ml-3.25 size-10.75 shrink-0 overflow-hidden rounded-full ring-2 ring-white/20 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]">
          <Image
            src="/images/customer-2.png"
            alt=""
            width={80}
            height={143}
            className="absolute left-0 top-[-39.51%] h-[179.02%] w-full max-w-none"
          />
        </span>
        <span className="relative -ml-3.25 flex size-10.75 shrink-0 items-center justify-center rounded-full bg-[#0878d1] text-[17.18px] font-bold leading-[25.77px] text-white ring-2 ring-white/20 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]">
          +10k
        </span>
      </div>

      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-1">
          <FaStar
            aria-hidden="true"
            className="h-[11.9px] w-[12.53px] shrink-0 text-[#f59e0b]"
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
  const [isSwiping, setIsSwiping] = useState(false);
  const swipeStart = useRef(null);
  const currentSlide = slides[activeSlide];

  useEffect(() => {
    if (isSwiping) return undefined;

    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeSlide, isSwiping]);

  const handleTouchStart = (event) => {
    const target = event.target;
    if (target.closest("a, button, input, textarea, select")) {
      swipeStart.current = null;
      return;
    }

    const touch = event.touches[0];
    swipeStart.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
    setIsSwiping(true);
  };

  const handleTouchEnd = (event) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    setIsSwiping(false);

    if (!start) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0) {
      selectNextSlide();
    } else {
      selectPreviousSlide();
    }
  };

  const selectPreviousSlide = () => {
    setActiveSlide((current) => (current + slides.length - 1) % slides.length);
  };
  const selectNextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  return (
    <section
      aria-label="Featured collection"
      className="relative isolate touch-pan-y overflow-hidden rounded-b-[30px] bg-[#091b36] pb-10 pt-32.5 shadow-[0_4px_34.8px_rgba(0,0,0,0.58),0_24px_60px_-15px_rgba(9,27,54,0.18)] md:h-162.5 md:rounded-b-[50px] md:py-0"
      id="hero"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {slides.map((slide, index) => (
        <Image
          key={slide.image}
          src={slide.image}
          alt=""
          fill
          aria-hidden={activeSlide !== index}
          fetchPriority={activeSlide === index ? "high" : "auto"}
          priority={activeSlide === index}
          quality={80}
          sizes="100vw"
          className={`object-cover object-center transition-opacity duration-700 ease-in-out ${
            activeSlide === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(246.86deg,rgba(9,16,22,0.68)_56.35%,rgba(9,16,22,0.68)_75.79%,rgba(9,16,22,0.88)_89.17%)] md:bg-[linear-gradient(90deg,rgba(9,27,54,0.95)_0%,rgba(9,27,54,0.7)_50%,rgba(9,27,54,0)_100%)]" />

      {/* Mobile Hero Content (< 768px) */}
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center gap-[11.3px] px-4 text-center md:hidden">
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

        <p className="px-2 text-[15px] leading-[23px] text-[#e2e8f0]">
          {currentSlide.subtitle}
        </p>

        <div className="flex w-full flex-wrap items-center justify-center gap-3 py-[12.7px]">
          <Button
            as="a"
            className="h-auto! min-w-34! max-w-43! flex-1! rounded-full! bg-[#0d6970]! px-4! py-2.5! text-[14px]! font-semibold! leading-5! tracking-[0.3px]! text-white shadow-[0_4px_6px_-1px_#042f2e,0_2px_4px_-2px_#042f2e]!"
            href={currentSlide.primaryCta.href}
            variant="primary"
          >
            {currentSlide.primaryCta.label}
            <FaLongArrowAltRight aria-hidden="true" />
          </Button>
          <Button
            as="a"
            className="h-auto! min-w-34! max-w-43.5! flex-1! rounded-full! border! border-white/25! bg-[#091b36]/65! px-4.25! py-2.75! text-[14px]! font-medium! leading-5! tracking-[0.3px]! text-white! backdrop-blur-xs! hover:bg-[#091b36]/80!"
            href={currentSlide.secondaryCta.href}
            variant="glass"
          >
            {currentSlide.secondaryCta.label}
            <FaLongArrowAltRight aria-hidden="true" className="size-3 shrink-0" />
          </Button>
        </div>

        <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-black/40 px-3.75 py-1.75 shadow-[inset_0_2px_4px_0_rgba(0,0,0,0.05)]">
          <div aria-label="Over 10,000 customers" className="flex items-center">
            <span className="relative z-20 -mr-1.5 size-5 shrink-0 overflow-hidden rounded-full border border-[#14b8a6]">
              <Image
                src="/images/customer-1.png"
                alt=""
                width={40}
                height={24}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="relative z-10 -mr-1.5 size-5 shrink-0 overflow-hidden rounded-full border border-[#14b8a6]">
              <Image
                src="/images/customer-2.png"
                alt=""
                width={24}
                height={40}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="relative z-0 flex h-5 min-w-5.25 shrink-0 items-center justify-center rounded-full border border-[#14b8a6] bg-[#115e59] px-1 text-[10px] font-bold leading-3 text-[#99f6e4]">
              +10k
            </span>
          </div>

          <div className="flex flex-col items-start gap-[0.5px] text-left">
            <div className="flex items-center gap-1">
              <FaStar
                aria-hidden="true"
                className="size-2.5 shrink-0 text-[#f59e0b]"
              />
              <span className="text-[13px] font-bold leading-4 text-white">
                4.9/5
              </span>
            </div>
            <span className="text-[12px] leading-4 text-[#e2e8f0]">
              Trusted by 10,000+ patrons
            </span>
          </div>
        </div>

        <div
          aria-label="Choose slide"
          className="flex w-full items-center justify-center gap-1.5 pt-[8.7px]"
          role="group"
        >
          {[0, 1, 2].map((slide) => (
            <button
              aria-label={`Go to slide ${slide + 1}`}
              aria-pressed={activeSlide === slide}
              className={`h-1.5 cursor-pointer rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                activeSlide === slide
                  ? "w-5 bg-[#2dd4bf]"
                  : "w-1.5 bg-white/45"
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
        <div className="absolute inset-y-29.5 left-0 right-0 flex flex-col justify-center px-4 sm:left-[7%] sm:right-[12%] sm:px-6 md:inset-y-31.25 md:left-[8.55%] md:right-[18%] md:px-8 xl:inset-[125px_34%_59px_5.5%] xl:px-[42.949px]">
          <h1 className="text-[clamp(1.625rem,4.4vw,60.129px)] font-semibold leading-[1.08] tracking-[-1.5032px] text-[#f9f9ff] xl:text-[60.129px]">
            <span className="block sm:whitespace-nowrap">
              {currentSlide.line1Prefix}
              <span className="bg-linear-to-r from-[#62d4ff] via-[#d3e4ff] to-[#0f93a9] bg-clip-text text-transparent">
                {currentSlide.line1Accent}
              </span>
              {currentSlide.line1Suffix}
            </span>
            <span className="block sm:whitespace-nowrap">{currentSlide.line2}</span>
          </h1>

          <p className="mt-[17.18px] max-w-137.5 text-sm leading-[1.55] text-[#c0c7d4] sm:text-base md:text-lg xl:text-[19.327px] xl:leading-[30.065px]">
            {currentSlide.subtitle}
          </p>

          <div className="mt-[17.18px] flex flex-wrap items-center gap-2 pt-1">
            <Button
              as="a"
              className="h-auto! rounded-full! bg-linear-to-b! from-[#11414e]! to-[#0f718c]! px-[25.77px]! py-3! text-[15px]! font-normal! leading-[25.77px]! text-white drop-shadow-[0_12.885px_17.18px_rgba(8,120,209,0.28)] xl:py-[17.18px]! xl:text-[17.18px]!"
              href={currentSlide.primaryCta.href}
              variant="primary"
            >
              {currentSlide.primaryCta.label}
              <FaLongArrowAltRight aria-hidden="true" />
            </Button>
            <Button
              as="a"
              className="h-auto! rounded-full! border! border-white/25! bg-[#091b36]/65! px-[25.77px]! py-3! text-[15px]! font-normal! leading-[25.77px]! text-[#f9f9ff]! backdrop-blur-[25.77px]! hover:bg-[#091b36]/80! xl:py-[17.18px]! xl:text-[17.18px]!"
              href={currentSlide.secondaryCta.href}
              variant="glass"
            >
              {currentSlide.secondaryCta.label}
              <FaLongArrowAltRight aria-hidden="true" className="size-4 shrink-0" />
            </Button>
          </div>

          <div className="mt-[17.18px]">
            <SocialProof />
          </div>
        </div>
      </Container>

      <Button
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-20 h-12! w-12! -translate-y-1/2 rounded-full! border! border-white/20! bg-[#091b36]/90! p-0! text-white! backdrop-blur-xl! shadow-[0_8px_24px_rgba(9,27,54,0.3)]! hover:bg-[#091b36]! max-sm:hidden md:left-11"
        onClick={selectPreviousSlide}
        size="sm"
        variant="glass"
      >
        <FaLongArrowAltLeft aria-hidden="true" />
      </Button>
      <Button
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-20 h-12! w-12! -translate-y-1/2 rounded-full! border! border-white/20! bg-[#091b36]/90! p-0! text-white! backdrop-blur-xl! shadow-[0_8px_24px_rgba(9,27,54,0.3)]! hover:bg-[#091b36]! max-sm:hidden md:right-10.5"
        onClick={selectNextSlide}
        size="sm"
        variant="glass"
      >
        <FaLongArrowAltRight aria-hidden="true" />
      </Button>

      <div
        aria-label="Choose slide"
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-1 rounded-full bg-white/15 px-4 py-1.5 backdrop-blur-xl md:flex"
        role="group"
      >
        {[0, 1, 2].map((slide) => (
          <button
            aria-label={`Go to slide ${slide + 1}`}
            aria-pressed={activeSlide === slide}
            className={`h-2 cursor-pointer rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              activeSlide === slide ? "w-8 bg-[#f9f9ff]" : "w-2 bg-white/50"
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
