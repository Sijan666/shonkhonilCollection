import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";
import Container from "../ui/Container";
import inter from "../ui/inter";

const details = [
  {
    title: "Hand-embroidered zardozi work",
    description:
      "Crafted meticulously by master weavers from Narayanganj and Dhaka ateliers.",
  },
  {
    title: "Pure organic silk & breathable lawn",
    description:
      "Sourced sustainably to offer featherweight ease during humid subcontinental summers.",
  },
  {
    title: "Curated jewel and pastel palettes",
    description:
      "Signature shonkhonil blues, sage greens, and royal purples tuned to festive light.",
  },
];

export default function CollectionShowcase() {
  return (
    <>
      {/* Mobile Layout (< 768px) */}
      <section
        className="w-full bg-white px-[14px] py-[32px] md:hidden"
        id="collection-showcase-mobile"
      >
        <div className="flex w-full flex-col overflow-hidden rounded-[16px] border border-[#e2e8f0] bg-[#f8fafc] p-px shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
          <div className="relative h-[256px] w-full overflow-hidden bg-[#e2e8f0]">
            <Image
              src="/images/sections/collection-editorial.png"
              alt="A model wearing an embroidered teal festive dress"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full border border-white/20 bg-black/60 px-[11px] py-[5px] backdrop-blur-[12px]">
              <Image
                src="/images/sections/collection-purity.svg"
                alt=""
                width={10}
                height={9}
                className="max-h-[9px] max-w-[10px] shrink-0 object-contain brightness-0 invert"
                style={{ width: "auto", height: "auto" }}
              />
              <span className="text-[10px] font-semibold leading-[15px] text-white">
                100% Pure Fabrics
              </span>
            </div>

            <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full border border-[#e2e8f0] bg-white/90 px-[11px] py-[5px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] backdrop-blur-[12px]">
              <Image
                src="/images/sections/collection-artisan.svg"
                alt=""
                width={10}
                height={10}
                className="max-h-[10px] max-w-[10px] shrink-0 object-contain"
                style={{ width: "auto", height: "auto" }}
              />
              <span className="text-[10px] font-bold leading-[15px] text-[#0f172a]">
                Over 40 hours per piece
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-1 p-5">
            <p className="text-[10px] font-bold leading-[15px] tracking-[1px] text-[#0d6970] uppercase">
              Atelier Editorial
            </p>
            <h2 className="text-[20px] font-bold leading-[27.5px] text-[#0f172a]">
              The Heritage &amp; Festive Edit
            </h2>
            <p className="pt-1 text-[12px] leading-[19.5px] text-[#475569]">
              From everyday poise to grand wedding celebrations, each piece
              embodies traditional Bangladeshi craftsmanship blended seamlessly
              with modern silhouette cuts engineered for absolute comfort.
            </p>

            <ul className="flex w-full flex-col gap-[10px] pb-4 pt-3">
              {details.map((detail) => (
                <li className="flex min-w-0 items-start gap-[10px]" key={detail.title}>
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#d3e4ff]">
                    <Image
                      src="/images/sections/collection-check.svg"
                      alt=""
                      width={9}
                      height={7}
                      className="shrink-0"
                      style={{ width: "auto", height: "auto" }}
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[12px] font-semibold leading-4 text-[#0f172a]">
                      {detail.title}:
                    </h3>
                    <p className="text-[11px] leading-4 text-[#64748b]">
                      {detail.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              className="flex w-full items-center justify-center gap-2 rounded-[24px] bg-[#2896b4] py-[10px] text-[12px] font-semibold leading-4 text-white shadow-[0_1px_3px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#22829d]"
              href="#featured-products"
            >
              Explore Full Collection
              <Image
                src="/images/sections/collection-arrow.svg"
                alt=""
                width={10}
                height={9}
                className="shrink-0"
                style={{ width: "auto", height: "auto" }}
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Tablet & Desktop Layout (>= 768px) */}
      <Container
        as="section"
        className={`${inter} hidden pt-2 !px-3 sm:!px-4 md:block lg:!px-0`}
        id="collection-showcase"
      >
      <div className="grid grid-cols-1 gap-6 rounded-[28px] border border-[#c3c3c3] bg-[#f0f3ff] p-5 sm:rounded-[40px] sm:p-8 lg:grid-cols-2 lg:gap-6 lg:rounded-[48px] lg:p-10">
        <div className="relative aspect-[4/5] min-w-0 overflow-hidden rounded-2xl shadow-[0_25px_22.4px_-14px_rgba(115,115,115,0.25)]">
          <Image
            src="/images/sections/collection-editorial.png"
            alt="A model wearing an embroidered teal festive dress"
            width={512}
            height={640}
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="absolute top-0 left-[-61.89%] h-full w-[223.78%] max-w-none"
          />

          <div className="absolute top-3 left-3 flex items-center gap-1 rounded-xl bg-[rgba(255,255,255,0.9)] p-2 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)] backdrop-blur-2xl sm:top-6 sm:left-6">
            <Image
              src="/images/sections/collection-purity.svg"
              alt=""
              width={13}
              height={18}
              className="shrink-0"
              style={{ width: "auto", height: "auto" }}
            />
            <div>
              <p className="text-[12px] font-bold leading-4 text-[#091b36]">
                100% Pure Fabrics
              </p>
              <p className="text-[11.2px] leading-[16.8px] text-[#717783]">
                Lab Verified Purity
              </p>
            </div>
          </div>

          <div className="absolute right-3 bottom-3 flex items-center gap-1 rounded-xl bg-[rgba(255,255,255,0.9)] p-2 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)] backdrop-blur-2xl sm:right-6 sm:bottom-6">
            <Image
              src="/images/sections/collection-artisan.svg"
              alt=""
              width={17}
              height={17}
              className="shrink-0"
              style={{ width: "auto", height: "auto" }}
            />
            <div>
              <p className="text-[12px] font-bold leading-4 text-[#091b36]">
                Artisan Handcrafted
              </p>
              <p className="text-[11.2px] leading-[16.8px] text-[#717783]">
                Over 40 Hours per piece
              </p>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col items-start gap-4 pt-0.5 lg:self-center">
          <p className="text-[14px] font-bold leading-5 tracking-[1.4px] text-[#2796b4] uppercase">
            Atelier Editorial
          </p>

          <h2 className="pt-0.5 text-[clamp(30px,3.3vw,40px)] font-semibold leading-[1.25] text-[#091b36]">
            The Heritage &amp; Festive Edit
          </h2>

          <p className="text-[16px] leading-7 text-[#404752] sm:text-[18px]">
            From everyday poise to grand wedding celebrations, each piece
            embodies traditional Bangladeshi craftsmanship blended seamlessly
            with modern silhouette cuts engineered for absolute comfort.
          </p>

          <ul className="flex w-full flex-col gap-2 pt-1">
            {details.map((detail) => (
              <li className="flex min-w-0 items-start gap-2" key={detail.title}>
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#d3e4ff]">
                  <Image
                    src="/images/sections/collection-check.svg"
                    alt=""
                    width={11}
                    height={8}
                    style={{ width: "auto", height: "auto" }}
                  />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[18px] font-bold leading-6 text-[#091b36]">
                    {detail.title}
                  </h3>
                  <p className="text-[14px] leading-5 text-[#404752]">
                    {detail.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <Button
            as={Link}
            href="#featured-products"
            variant="primary"
            size="lg"
            className="!h-auto !rounded-full !bg-[#2796b4] !px-6 !py-4 !text-[18px] !font-semibold !leading-6 !text-white !shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]"
          >
            Explore Full Collection
            <Image
              src="/images/sections/collection-arrow.svg"
              alt=""
              width={12}
              height={12}
              style={{ width: "auto", height: "auto" }}
            />
          </Button>
        </div>
      </div>
    </Container>
    </>
  );
}
