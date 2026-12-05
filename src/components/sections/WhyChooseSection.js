import Image from "next/image";
import Container from "../ui/Container";
import inter from "../ui/inter";

const benefits = [
  {
    title: "Fast Nationwide Delivery",
    description:
      "Express delivery within 24-48 hours across Dhaka city and door-to-door coverage nationwide throughout Bangladesh.",
    icon: "/images/sections/why-delivery.svg",
    iconBackground: "bg-[rgba(0,95,168,0.1)]",
  },
  {
    title: "Secure Local Payment",
    description:
      "100% encrypted checkout with instant bKash, Nagad, Visa, Mastercard, and Cash on Delivery at your doorstep.",
    icon: "/images/sections/why-payment.svg",
    iconBackground: "bg-[rgba(93,77,189,0.1)]",
  },
  {
    title: "7-Day Easy Returns",
    description:
      "Simple hassle-free size exchanges and returns policy designed to ensure complete peace of mind for every ensemble.",
    icon: "/images/sections/why-returns.svg",
    iconBackground: "bg-[rgba(0,101,129,0.1)]",
  },
  {
    title: "24/7 Dedicated Support",
    description:
      "Direct WhatsApp concierge and telephone assistance for fabric guidance, sizing advice, and tracking queries.",
    icon: "/images/sections/why-support.svg",
    iconBackground: "bg-[rgba(8,120,209,0.1)]",
  },
];

export default function WhyChooseSection() {
  return (
    <Container
      as="section"
      className={`${inter} pt-2 !px-3 sm:!px-4 lg:!px-0`}
      id="why-choose-shonkhonil"
    >
      <div className="flex flex-col gap-4">
        <header className="mx-auto flex w-full max-w-[672px] flex-col items-center gap-1 pt-0.5">
          <p className="text-center text-[14px] font-bold leading-5 tracking-[1.4px] text-[#2796b4] uppercase">
            The Heritage Standard
          </p>
          <h2 className="pt-0.5 text-center text-[clamp(28px,3.3vw,40px)] font-semibold leading-[1.2] text-[#091b36]">
            Why Choose ShonkHonil?
          </h2>
          <p className="text-center text-[16px] leading-6 text-[#404752]">
            Everything you need for an uncompromisingly smooth and trusted
            luxury wardrobe experience.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <article
              className="flex min-w-0 flex-col items-start gap-2 rounded-2xl border border-[#c3c3c3] bg-[rgba(255,255,255,0.8)] p-6 shadow-[0_8px_24px_rgba(9,27,54,0.05)] backdrop-blur-2xl"
              key={benefit.title}
            >
              <div
                className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${benefit.iconBackground}`}
              >
                <Image
                  src={benefit.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="shrink-0"
                />
              </div>
              <h3 className="text-[20px] font-bold leading-7 text-[#091b36]">
                {benefit.title}
              </h3>
              <p className="text-[14px] leading-5 text-[#404752]">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </Container>
  );
}
