import EarlyAccessConciergeStrip from "@/components/new-arrivals/EarlyAccessConciergeStrip";
import EditorialDropHighlight from "@/components/new-arrivals/EditorialDropHighlight";
import NewArrivalsCatalog from "@/components/new-arrivals/NewArrivalsCatalog";
import Container from "@/components/ui/Container";
import PageBanner from "@/components/ui/PageBanner";
import inter from "@/components/ui/inter";

export const metadata = {
  title: "New Arrivals — Shonkhonil",
  description:
    "Discover the latest 2026 capsule drops from Shonkhonil: hand-loomed Jamdani, Monsoon Muslin edits, and bespoke Pure Lawn ensembles.",
};

export default function NewArrivalsPage() {
  return (
    <main
      className={`${inter} flex min-h-screen flex-col gap-10 overflow-x-clip bg-[#fdfdfd] pb-14 md:gap-14`}
    >
      {/* 1. Unified Dark-Navy Editorial Banner */}
      <PageBanner
        currentPage="New Arrivals"
        eyebrow="Just Landed • 2026 Edit"
        subtitle="Fresh handloom silhouettes, featherlight Dhakai Muslin, and bespoke festive three-pieces newly unveiled from our Banani atelier."
        title="Fresh From the Atelier"
      />

      {/* 2. Season Lookbook / Editorial Drop Highlight */}
      <section aria-label="Featured 2026 capsule drop">
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <EditorialDropHighlight />
        </Container>
      </section>

      {/* 3. Interactive Filter, Sort & New Arrivals Catalog Grid */}
      <section
        aria-labelledby="new-arrivals-heading"
        id="new-arrivals-catalog"
      >
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <NewArrivalsCatalog />
        </Container>
      </section>

      {/* 4. Early Access / Back-in-Stock Concierge Strip */}
      <section aria-label="Early access and restock alerts">
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <EarlyAccessConciergeStrip />
        </Container>
      </section>
    </main>
  );
}
