import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";
import Container from "../ui/Container";
import inter from "../ui/inter";

export default function PromoBanner() {
  return (
    <>
      {/* Mobile Layout (< 768px) */}
      <section className="w-full bg-white px-[14px] py-[24px] md:hidden" id="promotion-mobile">
        <div className="relative isolate w-full overflow-hidden rounded-[16px] border border-[#14b8a6]/20 bg-[linear-gradient(132.47deg,#082e33_0%,#0e4f57_50%,#081b20_100%)] p-[21px] shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)]">
          <div className="pointer-events-none absolute -bottom-8 -right-8 size-[176px] rounded-full bg-[#22d3ee]/10 blur-[40px]" />

          <div className="relative flex w-full flex-col items-start gap-3">
            <span className="rounded-[4px] bg-white/10 px-[10px] py-[2px] text-[10px] font-bold leading-[15px] tracking-[1px] text-[#2dd4bf] uppercase backdrop-blur-[12px]">
              Limited Time Offer
            </span>

            <h2 className="w-full font-bold text-white">
              <span className="block text-[24px] leading-[30px]">
                Get{" "}
                <span className="text-[30px] leading-[36px] text-[#fcd34d]">
                  30% OFF
                </span>
              </span>
              <span className="block text-[24px] leading-[30px]">
                On your first bespoke designer order
              </span>
            </h2>

            <p className="text-[12px] font-light leading-[19.5px] text-[#e2e8f0]/90">
              Apply code{" "}
              <span className="inline-block rounded-[4px] border border-white/20 bg-black/30 px-[7px] py-px font-bold text-white">
                SHONKHONIL30
              </span>{" "}
              during checkout. Valid for both ready-to-wear suits and custom
              atelier stitching orders.
            </p>

            <div className="w-full pt-2">
              <div className="flex w-full items-center gap-3 rounded-[12px] border border-white/15 bg-black/30 p-[11px] backdrop-blur-[4px]">
                <div className="relative size-[56px] shrink-0 overflow-hidden rounded-[8px] border border-white/20">
                  <Image
                    src="/images/sections/promo-banner.png"
                    alt="Banarasi Threads"
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-semibold leading-[13.5px] tracking-[0.45px] text-[#5eead4] uppercase">
                    Pure Georgette &amp; Lawn
                  </p>
                  <p className="truncate text-[12px] font-medium leading-4 text-white">
                    Handpicked Banarasi Threads &amp; Resham
                  </p>
                  <p className="flex items-center gap-1 pt-[1.5px] text-[10px] font-medium leading-[15px] text-[#fcd34d]">
                    <Image
                      src="/images/sections/promo-sparkle.svg"
                      alt=""
                      width={9}
                      height={9}
                      className="h-[9px] w-[9px] shrink-0 object-contain"
                      style={{ width: "auto", height: "auto" }}
                    />
                    <span>Certified Authentic Zari</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full pt-2">
              <Link
                className="flex w-full items-center justify-center rounded-[26px] bg-[#2796b4] py-[10px] text-[12px] font-bold leading-4 tracking-[0.6px] text-white uppercase transition-colors hover:bg-[#22829d]"
                href="#featured-products"
              >
                SHOP THE DEAL →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tablet & Desktop Layout (>= 768px) */}
      <Container
        as="section"
        className={`${inter} hidden pt-2 !px-3 sm:!px-4 md:block lg:!px-0`}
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
                style={{ width: "auto", height: "auto" }}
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
                style={{ width: "auto", height: "auto" }}
              />
            </div>
          </div>
        </div>
      </div>
    </Container>
    </>
  );
}
