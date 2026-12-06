"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import Container from "../ui/Container";
import inter from "../ui/inter";

const testimonials = [
  {
    quote:
      '"The fabric quality and intricate zardozi craftsmanship on my three-piece completely exceeded expectations. Received countless compliments at my cousin\'s Holud night in Gulshan!"',
    name: "Nusrat Jahan",
    location: "Banani, Dhaka • Verified Buyer",
    avatar: "/images/sections/testimonial-avatar-1.png",
    imagePosition: "left-[-39.51%] top-0 h-full w-[179.02%]",
  },
  {
    quote:
      '"Finding genuine pure lawn dresses online in Chittagong that match the studio photos used to be impossible. Shonkhonil delivers authentic, high-grade tailoring every single time."',
    name: "Sadia Islam",
    location: "Khulshi, Chittagong • Verified Buyer",
    avatar: "/images/sections/testimonial-avatar-2.png",
    imagePosition: "left-[-39.51%] top-0 h-full w-[179.02%]",
  },
  {
    quote:
      '"The chiffon saree draping is sublime. Express delivery arrived within 36 hours in Sylhet with beautiful luxury packaging and care instructions. Highly recommended atelier!"',
    name: "Farhana Rahman",
    location: "Upashahar, Sylhet • Verified Buyer",
    avatar: "/images/sections/testimonial-avatar-3.png",
    imagePosition: "left-[-41.76%] top-0 h-full w-[183.51%]",
  },
];

function TestimonialCard({ testimonial }) {
  return (
    <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#c3c3c3] bg-[rgba(255,255,255,0.9)] p-6 shadow-[0_10px_30px_rgba(9,27,54,0.06)] backdrop-blur-2xl">
      <div className="flex flex-col gap-2">
        <div aria-label="5 out of 5 stars" className="flex items-center">
          {Array.from({ length: 5 }, (_, index) => (
            <Image
              key={index}
              src="/images/sections/testimonial-star.svg"
              alt=""
              width={14}
              height={13}
              style={{ width: "auto", height: "auto" }}
            />
          ))}
        </div>
        <p className="text-[16px] leading-6 text-[#091b36] italic">
          {testimonial.quote}
        </p>
      </div>

      <div className="flex items-center gap-2 pt-4">
        <div className="relative size-11 shrink-0 overflow-hidden rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
          <Image
            src={testimonial.avatar}
            alt=""
            width={336}
            height={336}
            className={`absolute max-w-none ${testimonial.imagePosition}`}
          />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1">
            <h3 className="truncate text-[16px] font-bold leading-6 text-[#091b36]">
              {testimonial.name}
            </h3>
            <Image
              src="/images/sections/testimonial-verified.svg"
              alt="Verified buyer"
              width={13}
              height={12}
              className="shrink-0"
              style={{ width: "auto", height: "auto" }}
            />
          </div>
          <p className="text-[12px] leading-[18px] text-[#717783]">
            {testimonial.location}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  return (
    <>
      {/* Mobile Layout (< 768px) */}
      <section
        className="flex w-full flex-col items-center gap-4 bg-white px-[14px] py-[28px] md:hidden"
        id="testimonials-mobile"
      >
        <header className="flex w-full max-w-[320px] flex-col items-center gap-1 text-center">
          <p className="text-[10px] font-bold leading-[15px] tracking-[1px] text-[#0d6970] uppercase">
            Client Reflections
          </p>
          <h2 className="text-[20px] font-bold leading-[28px] text-[#0f172a]">
            What Our Customers Say
          </h2>
          <p className="text-[12px] leading-4 text-[#64748b]">
            Real experiences from verified fashion connoisseurs and bridal
            patrons across Bangladesh.
          </p>
        </header>

        <div className="w-full overflow-hidden">
          <Swiper
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            centeredSlides={false}
            className="w-full"
            loop={true}
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: ".testimonials-prev",
              nextEl: ".testimonials-next",
            }}
            slidesPerView={1}
            spaceBetween={16}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide className="!h-auto" key={testimonial.name}>
                <article className="flex h-full min-w-0 flex-col justify-between gap-3 rounded-[12px] border border-[#e2e8f0] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                  <div className="flex flex-col gap-2">
                    <div aria-label="5 out of 5 stars" className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }, (_, index) => (
                        <Image
                          key={index}
                          src="/images/sections/testimonial-star.svg"
                          alt=""
                          width={12}
                          height={11}
                          className="shrink-0"
                          style={{ width: "auto", height: "auto" }}
                        />
                      ))}
                    </div>
                    <p className="text-[12px] leading-[18px] text-[#0f172a] italic">
                      {testimonial.quote}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 pt-1">
                    <div className="relative size-9 shrink-0 overflow-hidden rounded-full border border-[#e2e8f0] shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        sizes="36px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <h3 className="truncate text-[12px] font-bold leading-4 text-[#0f172a]">
                          {testimonial.name}
                        </h3>
                        <Image
                          src="/images/sections/testimonial-verified.svg"
                          alt="Verified buyer"
                          width={11}
                          height={10}
                          className="shrink-0"
                          style={{ width: "auto", height: "auto" }}
                        />
                      </div>
                      <p className="truncate text-[10px] leading-[14px] text-[#64748b]">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              aria-label="Previous testimonial"
              className="testimonials-prev flex h-9 w-9 items-center justify-center rounded-full border border-[#091b36]/20 bg-[#fdfdfd] text-[#091b36] shadow-sm transition-all hover:bg-[#091b36] hover:text-white active:scale-95"
              type="button"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              aria-label="Next testimonial"
              className="testimonials-next flex h-9 w-9 items-center justify-center rounded-full border border-[#091b36]/20 bg-[#fdfdfd] text-[#091b36] shadow-sm transition-all hover:bg-[#091b36] hover:text-white active:scale-95"
              type="button"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Tablet & Desktop Layout (>= 768px) */}
      <Container
        as="section"
        className={`${inter} hidden pt-2 !px-3 sm:!px-4 md:block lg:!px-0`}
        id="testimonials"
      >
      <div className="flex flex-col items-center gap-4">
        <header className="flex w-full max-w-[672px] flex-col items-center gap-1 pt-0.5">
          <p className="text-center text-[14px] font-bold leading-5 tracking-[1.4px] text-[#005fa8] uppercase">
            Client Reflections
          </p>
          <h2 className="pt-0.5 text-center text-[clamp(28px,3.3vw,40px)] font-semibold leading-[1.2] text-[#091b36]">
            What Our Customers Say
          </h2>
          <p className="text-center text-[16px] leading-6 text-[#404752]">
            Real experiences from verified fashion connoisseurs and bridal
            patrons across Bangladesh.
          </p>
        </header>

        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
            />
          ))}
        </div>
      </div>
    </Container>
    </>
  );
}
