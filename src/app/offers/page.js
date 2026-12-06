import DiscountedOffersGrid from "@/components/offers/DiscountedOffersGrid";
import FestiveOfferSpotlight from "@/components/offers/FestiveOfferSpotlight";
import PromoVoucherStrip from "@/components/offers/PromoVoucherStrip";
import Container from "@/components/ui/Container";
import PageBanner from "@/components/ui/PageBanner";
import inter from "@/components/ui/inter";

export const metadata = {
  title: "Offers & Exclusive Deals — Shonkhonil",
  description:
    "Explore Shonkhonil's seasonal couture offers, copyable privilege voucher codes, and curated savings on Jamdani, Muslin, and Pure Lawn ensembles.",
};

export default function OffersPage() {
  return (
    <main
      className={`${inter} flex min-h-screen flex-col gap-10 overflow-x-clip bg-[#fdfdfd] pb-14 md:gap-14`}
    >
      {/* 1. Unified Dark-Navy Editorial Banner */}
      <PageBanner
        currentPage="Offers"
        eyebrow="Exclusive Privileges"
        subtitle="Seasonal reductions on heirloom Jamdani weaves, pure lawn three-pieces, and bespoke festive silhouettes crafted in our Dhaka atelier."
        title="Seasonal Couture & Festive Offers"
      />

      {/* 2. Featured Festive / Seasonal Offer Spotlight */}
      <section aria-label="Featured seasonal offer">
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <FestiveOfferSpotlight />
        </Container>
      </section>

      {/* 3. Interactive Promo Voucher Codes Strip */}
      <section aria-labelledby="voucher-codes-heading">
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <div className="mb-5 flex flex-col gap-1.5">
            <span className="text-[11px] font-bold tracking-[1px] text-[#2796b4] uppercase">
              Privilege Codes
            </span>
            <h2
              className="break-words text-[22px] font-bold leading-snug text-[#091b36] sm:text-[28px]"
              id="voucher-codes-heading"
            >
              Atelier Voucher Privileges
            </h2>
          </div>
          <PromoVoucherStrip />
        </Container>
      </section>

      {/* 4. Discounted Collection Grid */}
      <section aria-labelledby="discounted-deals-heading" id="discounted-deals">
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <DiscountedOffersGrid />
        </Container>
      </section>
    </main>
  );
}
