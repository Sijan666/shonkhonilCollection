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
        <span className="relative -ml-3.25 flex size-10.75 shrink-0 items-center justify-center rounded-full bg-[#0f5c73] text-[17.18px] font-bold leading-[25.77px] text-white ring-2 ring-white/20 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]">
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
        <span className="text-[12.885px] leading-[19.327px] text-[#e2e8f0]">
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
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,16,22,0.78)_0%,rgba(9,16,22,0.82)_65%,rgba(9,16,22,0.92)_100%)] md:bg-[linear-gradient(90deg,rgba(9,27,54,0.96)_0%,rgba(9,27,54,0.88)_55%,rgba(9,27,54,0.45)_100%)]" />

      {/* Hero Content (Single <h1> across all viewports) */}
      <Container className="relative z-10 px-0! md:h-full md:px-6! lg:px-8!">
        <div className="mx-auto flex w-full max-w-md flex-col items-center gap-[11.3px] px-4 text-center md:absolute md:inset-y-31.25 md:left-[8.55%] md:right-[18%] md:max-w-none md:items-start md:justify-center md:gap-0 md:px-8 md:text-left xl:inset-[125px_34%_59px_5.5%] xl:px-[42.949px]">
          <h1 className="text-[30px] font-semibold leading-[37.5px] tracking-[-0.75px] text-white md:text-[clamp(1.625rem,4.4vw,60.129px)] md:leading-[1.08] md:tracking-[-1.5032px] md:text-[#f9f9ff] xl:text-[60.129px]">
            <span className="block md:whitespace-nowrap">
              {currentSlide.line1Prefix}
              <span className="font-normal italic text-[#5eead4] underline decoration-[#0d9488]/40 decoration-[3px] decoration-wavy underline-offset-4 md:bg-linear-to-r md:from-[#62d4ff] md:via-[#d3e4ff] md:to-[#5eead4] md:bg-clip-text md:font-semibold md:not-italic md:text-transparent md:no-underline">
                {currentSlide.line1Accent}
              </span>
              {currentSlide.line1Suffix}
            </span>
            <span className="block md:whitespace-nowrap">{currentSlide.line2}</span>
          </h1>

          <p className="px-2 text-[15px] leading-[23px] text-[#e2e8f0] md:mt-[17.18px] md:max-w-137.5 md:px-0 md:text-lg md:leading-[1.55] xl:text-[19.327px] xl:leading-[30.065px]">
            {currentSlide.subtitle}
          </p>

          <div className="flex w-full flex-wrap items-center justify-center gap-3 py-[12.7px] md:mt-[17.18px] md:w-auto md:justify-start md:gap-2 md:py-0 md:pt-1">
            <Button
              as="a"
              className="h-auto! min-w-34! max-w-43! flex-1! rounded-full! bg-[#0f5c73]! px-4! py-2.5! text-[14px]! font-semibold! leading-5! tracking-[0.3px]! text-white shadow-[0_4px_6px_-1px_#042f2e,0_2px_4px_-2px_#042f2e]! hover:bg-[#0c4a5d]! md:min-w-0! md:max-w-none! md:flex-none! md:bg-linear-to-b! md:from-[#0f5c73]! md:to-[#115e75]! md:px-[25.77px]! md:py-3! md:text-[15px]! md:font-normal! md:leading-[25.77px]! md:tracking-normal! md:shadow-none! md:drop-shadow-[0_12.885px_17.18px_rgba(8,120,209,0.28)] xl:py-[17.18px]! xl:text-[17.18px]!"
              href={currentSlide.primaryCta.href}
              variant="primary"
            >
              {currentSlide.primaryCta.label}
              <FaLongArrowAltRight aria-hidden="true" />
            </Button>
            <Button
              as="a"
              className="h-auto! min-w-34! max-w-43.5! flex-1! rounded-full! border! border-white/25! bg-[#091b36]/75! px-4.25! py-2.75! text-[14px]! font-medium! leading-5! tracking-[0.3px]! text-white! backdrop-blur-xs! hover:bg-[#091b36]/90! md:min-w-0! md:max-w-none! md:flex-none! md:px-[25.77px]! md:py-3! md:text-[15px]! md:font-normal! md:leading-[25.77px]! md:tracking-normal! md:text-[#f9f9ff]! md:backdrop-blur-[25.77px]! xl:py-[17.18px]! xl:text-[17.18px]!"
              href={currentSlide.secondaryCta.href}
              variant="glass"
            >
              {currentSlide.secondaryCta.label}
              <FaLongArrowAltRight aria-hidden="true" className="size-3 shrink-0 md:size-4" />
            </Button>
          </div>

          {/* Mobile Social Proof */}
          <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-[#091b36]/75 px-3.75 py-1.75 shadow-[inset_0_2px_4px_0_rgba(0,0,0,0.05)] md:hidden">
            <div aria-label="Over 10,000 customers" className="flex items-center">
              <span className="relative z-20 -mr-1.5 size-5 shrink-0 overflow-hidden rounded-full border border-[#5eead4]">
                <Image
                  src="/images/customer-1.png"
                  alt=""
                  width={40}
                  height={24}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="relative z-10 -mr-1.5 size-5 shrink-0 overflow-hidden rounded-full border border-[#5eead4]">
                <Image
                  src="/images/customer-2.png"
                  alt=""
                  width={24}
                  height={40}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="relative z-0 flex h-5 min-w-5.25 shrink-0 items-center justify-center rounded-full border border-[#5eead4] bg-[#0f5c73] px-1 text-[10px] font-bold leading-3 text-white">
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

          {/* Tablet & Desktop Social Proof */}
          <div className="mt-[17.18px] hidden md:block">
            <SocialProof />
          </div>

          {/* Mobile Slide Indicators */}
          <div
            aria-label="Choose slide"
            className="flex w-full items-center justify-center gap-1.5 pt-[8.7px] md:hidden"
            role="group"
          >
            {[0, 1, 2].map((slide) => (
              <button
                aria-label={`Go to slide ${slide + 1}`}
                aria-pressed={activeSlide === slide}
                className={`h-1.5 cursor-pointer rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  activeSlide === slide
                    ? "w-5 bg-[#5eead4]"
                    : "w-1.5 bg-white/65"
                }`}
                key={slide}
                onClick={() => setActiveSlide(slide)}
                type="button"
              />
            ))}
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
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-1 rounded-full bg-[#091b36]/75 px-4 py-1.5 backdrop-blur-xl md:flex"
        role="group"
      >
        {[0, 1, 2].map((slide) => (
          <button
            aria-label={`Go to slide ${slide + 1}`}
            aria-pressed={activeSlide === slide}
            className={`h-2 cursor-pointer rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              activeSlide === slide ? "w-8 bg-[#f9f9ff]" : "w-2 bg-white/65"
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
