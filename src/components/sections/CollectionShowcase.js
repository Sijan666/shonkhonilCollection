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
    <Container
      as="section"
      className={`${inter} pt-2 !px-3 sm:!px-4 lg:!px-0`}
      id="collection-showcase"
    >
      <div className="grid grid-cols-1 gap-6 rounded-[28px] border border-[#c3c3c3] bg-[#f0f3ff] p-5 sm:rounded-[40px] sm:p-8 lg:grid-cols-2 lg:gap-6 lg:rounded-[48px] lg:p-10">
        <div className="relative aspect-[4/5] min-w-0 overflow-hidden rounded-2xl shadow-[0_25px_22.4px_-14px_rgba(115,115,115,0.25)]">
          <Image
            src="/images/sections/collection-editorial.png"
            alt="A model wearing an embroidered teal festive dress"
            width={512}
            height={640}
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
            />
          </Button>
        </div>
      </div>
    </Container>
  );
}
