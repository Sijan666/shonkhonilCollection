import Image from "next/image";
import Link from "next/link";
import { FiAward, FiCheckCircle } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import PageBanner from "@/components/ui/PageBanner";
import inter from "@/components/ui/inter";

export const metadata = {
  title: "About Us — Shonkhonil",
  description:
    "Discover how Shonkhonil weaves Bangladeshi handloom heritage, Dhakai Jamdani, and contemporary haute couture into timeless silhouettes.",
};

const metrics = [
  { value: "100%", label: "Authentic Weaves" },
  { value: "15,000+", label: "Happy Patrons" },
  { value: "85+", label: "Master Artisans" },
  { value: "64 Districts", label: "Nationwide Delivery" },
];

const pillars = [
  {
    eyebrow: "01 • Material Purity",
    title: "Pure Fabrics",
    description:
      "Every silhouette begins with authentic Dhakai Jamdani, featherlight Muslin, and breathable Pure Lawn sourced directly from heritage weaving clusters.",
    icon: FiAward,
    iconColor: "text-[#005fa8]",
  },
  {
    eyebrow: "02 • Heritage Looms",
    title: "Ethical Artisan Craft",
    description:
      "We partner directly with multi-generational weavers and embroiderers across Bangladesh, ensuring fair-wage livelihoods and living craft preservation.",
    icon: HiOutlineSparkles,
    iconColor: "text-[#5d4dbd]",
  },
  {
    eyebrow: "03 • Atelier Standard",
    title: "Bespoke Tailoring Precision",
    description:
      "From hand-finished zari hems to modern structured drapes, each garment undergoes meticulous pattern engineering and multi-point quality inspection.",
    icon: FiCheckCircle,
    iconColor: "text-[#001c38]",
  },
];

const atelierGallery = [
  {
    src: "/images/sections/insta-1.png",
    alt: "Shonkhonil ivory jamdani muslin craftsmanship",
  },
  {
    src: "/images/sections/insta-2.png",
    alt: "Shonkhonil luxury packaging and atelier finish",
  },
  {
    src: "/images/sections/insta-3.png",
    alt: "Shonkhonil festive runway couture silhouette",
  },
  {
    src: "/images/sections/insta-4.png",
    alt: "Shonkhonil handwoven textile detail",
  },
];

export default function AboutPage() {
  return (
    <main
      className={`${inter} flex min-h-screen flex-col gap-12 overflow-x-clip bg-[#fdfdfd] pb-14 md:gap-16`}
    >
      {/* 1. Hero / Brand Story Banner */}
      <PageBanner
        currentPage="About"
        eyebrow="Our Atelier Story"
        subtitle="Born in Dhaka with a reverence for ancestral handlooms, Shonkhonil bridges Jamdani and Muslin artistry with contemporary luxury tailoring."
        title="Weaving Bangladeshi Heritage Into Timeless Couture"
      />

      {/* 2. Our Craft & Heritage Split Section */}
      <section aria-labelledby="craft-heritage-heading">
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#e2e8f0] bg-[#0f222f] shadow-[0_16px_40px_-14px_rgba(9,27,54,0.14)]">
                <Image
                  src="/images/sections/collection-editorial.png"
                  alt="Shonkhonil bespoke couture editorial showcase"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-bold tracking-[1px] text-[#0f5c73] uppercase md:text-[11px]">
                  Craft &amp; Heritage
                </span>
                <h2
                  className="break-words text-[24px] font-bold leading-tight text-[#05080f] md:text-[#091b36] sm:text-[32px]"
                  id="craft-heritage-heading"
                >
                  From Pit Looms of Narayanganj to Modern Runways
                </h2>
              </div>

              <div className="flex flex-col gap-3 text-[15px] leading-[24px] text-[#05080f] md:text-[13px] md:leading-6 md:text-[#404752] sm:text-[15px]">
                <p>
                  Every Shonkhonil creation starts at the loom—where master
                  weavers interlace fine cotton, silk, and metallic zari threads
                  by hand over weeks of patient devotion.
                </p>
                <p>
                  Our Banani atelier refines these heirloom textiles into
                  balanced, breathable silhouettes tailored for Eid soirées,
                  bridal receptions, and effortless everyday luxury.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
                {metrics.map((metric) => (
                  <div
                    className="flex flex-col rounded-2xl border border-[#e2e8f0] bg-white p-3.5 shadow-[0_4px_16px_-8px_rgba(9,27,54,0.08)]"
                    key={metric.label}
                  >
                    <span className="text-[18px] font-bold leading-6 text-[#05080f] md:text-[#091b36] sm:text-[20px]">
                      {metric.value}
                    </span>
                    <span className="mt-1 text-[13px] leading-5 text-[#05080f] md:text-[11px] md:leading-4 md:text-[#64748b]">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Our Pillars / Craftsmanship Values */}
      <section aria-labelledby="pillars-heading">
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <div className="mb-6 flex flex-col gap-1.5">
            <span className="text-[12px] font-bold tracking-[1px] text-[#0f5c73] uppercase md:text-[11px]">
              Our Philosophy
            </span>
            <h2
              className="break-words text-[24px] font-bold leading-tight text-[#05080f] md:text-[#091b36] sm:text-[32px]"
              id="pillars-heading"
            >
              Three Pillars of Shonkhonil Craftsmanship
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {pillars.map((pillar) => (
              <article
                className="flex min-w-0 flex-col gap-3 rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_10px_30px_-12px_rgba(9,27,54,0.08)] sm:p-6"
                key={pillar.title}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-bold tracking-[0.6px] text-[#0f5c73] uppercase md:text-[11px]">
                    {pillar.eyebrow}
                  </span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#f0f3ff]">
                    <pillar.icon
                      aria-hidden="true"
                      className={`size-5 shrink-0 ${pillar.iconColor}`}
                    />
                  </span>
                </div>

                <h3 className="text-[18px] font-bold leading-6 text-[#05080f] md:text-[#091b36]">
                  {pillar.title}
                </h3>

                <p className="text-[14px] leading-6 text-[#05080f] md:text-[13px] md:leading-5 md:text-[#404752]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Atelier Visual Gallery & Luxury CTA Banner */}
      <section aria-labelledby="atelier-gallery-heading">
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="text-[11px] font-bold tracking-[1px] text-[#0f5c73] uppercase">
                  Inside the Atelier
                </span>
                <h2
                  className="mt-1 text-[24px] font-bold leading-tight text-[#091b36] sm:text-[30px]"
                  id="atelier-gallery-heading"
                >
                  A Glimpse of Our Craft &amp; Runway
                </h2>
              </div>
              <Link
                className="text-[13px] font-bold text-[#0f5c73] hover:underline"
                href="/shop"
              >
                View All Designs →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {atelierGallery.map((item) => (
                <div
                  className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#e2e8f0] bg-[#f0f3ff]"
                  key={item.src}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-[rgba(19,78,74,0.5)] bg-gradient-to-r from-[#0b151f] via-[#0f222f] to-[#0b151f] p-6 text-white shadow-[0_14px_34px_-12px_rgba(9,27,54,0.3)] sm:flex-row sm:items-center sm:p-8">
              <div className="min-w-0">
                <span className="text-[10px] font-semibold tracking-[1px] text-[#2dd4bf] uppercase">
                  Seasonal Couture
                </span>
                <h3 className="mt-1 text-[20px] font-bold leading-7 text-white sm:text-[24px]">
                  Discover Handcrafted Heirloom Luxury
                </h3>
                <p className="mt-1 max-w-xl text-[12px] leading-5 text-[#cbd5e1] sm:text-[14px]">
                  Browse our latest Jamdani sarees, summer lawn three-pieces,
                  and bespoke festive edits.
                </p>
              </div>
              <Button
                as="a"
                className="!h-11 !w-full !shrink-0 !rounded-full !bg-[#0f5c73] hover:!bg-[#115e75] !px-6 !text-[13px] !font-semibold !text-white sm:!w-auto"
                href="/shop"
                size="md"
                variant="primary"
              >
                Explore Our Latest Collection
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
