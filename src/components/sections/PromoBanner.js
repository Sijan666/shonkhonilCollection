import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";
import Container from "../ui/Container";
import inter from "../ui/inter";

export default function PromoBanner() {
  return (
    <Container
      as="section"
      className={`${inter} pt-2 !px-3 sm:!px-4 lg:!px-0`}
      id="promotion"
    >
      <div className="relative isolate overflow-hidden rounded-[40px] bg-[linear-gradient(110deg,#114452_0%,#20314d_62%,#005fa8_100%)] shadow-[0_24px_50px_rgba(9,27,54,0.22)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_84px_30px_at_50%_50%,rgba(98,212,255,0.18),transparent)] opacity-80" />
        <div className="relative grid grid-cols-1 items-center gap-6 p-5 sm:p-8 lg:min-h-[414.5px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-6 lg:p-10">
          <div className="flex min-w-0 flex-col items-start gap-4 pt-0.5 lg:pt-0">
            <span className="rounded-full bg-[rgba(255,255,255,0.15)] px-4 py-1 text-[12px] font-bold leading-4 tracking-[1.2px] text-[#bce9ff] uppercase backdrop-blur-[12px]">
              Limited Time Offer
            </span>

            <div className="flex w-full flex-col gap-1">
              <h2 className="text-[clamp(40px,4.4vw,56px)] font-bold leading-[1] text-[#f9f9ff]">
                Get{" "}
                <span className="bg-gradient-to-r from-[#62d4ff] via-[#d3e4ff] to-[#9a8cff] bg-clip-text text-transparent">
                  30% OFF
                </span>
              </h2>
              <p className="text-[clamp(20px,2vw,24px)] font-semibold leading-8 text-[#dfe8ff]">
                On your first bespoke designer order
              </p>
            </div>

            <p className="max-w-[512px] text-[16px] leading-6 text-[#c0c7d4]">
              Apply code{" "}
              <span className="rounded bg-[rgba(255,255,255,0.1)] px-2 py-0.5 font-bold text-[#f9f9ff]">
                SHONKHONIL30
              </span>{" "}
              during checkout. Valid for both ready-to-wear suits and custom
              atelier stitching orders.
            </p>

            <Button
              as={Link}
              href="#featured-products"
              variant="primary"
              size="lg"
              className="!h-auto !rounded-full !bg-gradient-to-r !from-[#2796b4] !to-[#62d4ff] !px-6 !py-4 !text-[18px] !font-semibold !leading-6 !text-white !shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)]"
            >
              Shop the Deal
              <Image
                src="/images/sections/promo-arrow.svg"
                alt=""
                width={12}
                height={12}
              />
            </Button>
          </div>

          <div className="relative min-w-0 overflow-hidden rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/sections/promo-banner.png"
                alt="A stack of richly embroidered Banarasi fabrics"
                width={512}
                height={384}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="absolute top-0 left-[-18.82%] h-full w-[137.63%] max-w-none"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(9,27,54,0.8)] via-[rgba(9,27,54,0)] to-transparent" />
            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2 rounded-xl bg-[rgba(255,255,255,0.2)] p-2 text-white backdrop-blur-[12px]">
              <div className="min-w-0">
                <p className="text-[12px] font-bold leading-4 tracking-[0.6px] text-[#bce9ff] uppercase">
                  Pure Georgette &amp; Lawn
                </p>
                <p className="text-[14px] leading-5">
                  Handpicked Banarasi Threads
                </p>
              </div>
              <Image
                src="/images/sections/promo-sparkle.svg"
                alt=""
                width={22}
                height={21}
                className="shrink-0"
              />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
