import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";

const FABRIC_NOTES = [
  "Featherlight 100-count Dhakai Muslin",
  "Hand-loomed Jamdani & Zari borders",
  "Breathable Pure Lawn three-piece sets",
];

export default function EditorialDropHighlight() {
  return (
    <div className="relative isolate overflow-hidden rounded-[24px] border border-[#091b36]/10 bg-[#091b36] text-white shadow-[0_16px_40px_-12px_rgba(9,27,54,0.28)] md:rounded-[30px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-[#2796b4]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-[#01c0fb]/15 blur-3xl"
      />

      <div className="relative grid grid-cols-1 items-center gap-6 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0f222f] shadow-[0_20px_45px_rgba(0,0,0,0.35)]">
            <Image
              src="/images/sections/collection-editorial.png"
              alt="The Monsoon & Festive Muslin Edit — Shonkhonil 2026 Capsule"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 460px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#2796b4] px-3 py-1 text-[11px] font-bold tracking-[0.9px] text-white uppercase">
              2026 Capsule Drop
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#62d4ff]">
              Banani Atelier Release
            </span>
          </div>

          <h2 className="break-words text-[24px] font-bold leading-[1.2] tracking-[-0.4px] text-white sm:text-[32px] lg:text-[36px]">
            The Monsoon &amp; Festive Muslin Edit
          </h2>

          <p className="max-w-xl break-words text-[13px] leading-6 text-[#cbd5e1] sm:text-[15px]">
            Designed for effortless grace through warm evenings and festive
            gatherings, our latest capsule pairs heirloom Bangladeshi weaves
            with crisp contemporary tailoring.
          </p>

          <ul className="flex flex-col gap-2 pt-1 text-[12px] text-[#e2e8f0] sm:text-[13px]">
            {FABRIC_NOTES.map((note) => (
              <li className="flex items-center gap-2.5" key={note}>
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-[#62d4ff]"
                />
                <span className="min-w-0 break-words">{note}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              as="a"
              className="!h-11 !rounded-full !bg-[linear-gradient(109.65deg,#2796b4_11.68%,#01c0fb_95.23%)] !px-7 !text-[13px] !font-semibold !text-white shadow-[0_6px_18px_rgba(8,120,209,0.28)] hover:!opacity-95"
              href="/new-arrivals#new-arrivals-catalog"
            >
              Explore New Pieces
            </Button>
            <Link
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 text-[13px] font-semibold text-white transition-colors hover:bg-white/20"
              href="/shop"
            >
              Full Atelier Catalog
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
