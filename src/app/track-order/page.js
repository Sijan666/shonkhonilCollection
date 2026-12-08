import Container from "@/components/ui/Container";
import PageBanner from "@/components/ui/PageBanner";
import OrderTracker from "@/components/track-order/OrderTracker";

export const metadata = {
  title: "Track Your Order — Shonkhonil",
  description: "Check the latest delivery stage for your Shonkhonil order.",
};

export default function TrackOrderPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#f8fafc] pb-14">
      <PageBanner
        currentPage="Track Order"
        eyebrow="ORDER CONCIERGE"
        subtitle="Enter your order reference and phone number to view live atelier delivery status."
        title="Track Your Order"
      />
      <Container className="py-10 md:py-14">
        <OrderTracker />
      </Container>
    </main>
  );
}
