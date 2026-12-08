import Container from "@/components/ui/Container";
import PageBanner from "@/components/ui/PageBanner";
import CheckoutExperience from "@/components/checkout/CheckoutExperience";

export const metadata = {
  title: "Secure Checkout — Shonkhonil",
  description: "Complete your Shonkhonil order with secure delivery and payment details.",
};

export default function CheckoutPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#f8fafc] pb-14">
      <PageBanner
        currentPage="Checkout"
        eyebrow="SECURE CHECKOUT"
        subtitle="A few details bring your chosen pieces one step closer."
        title="Complete Your Order"
      />
      <Container className="py-10 md:py-14">
        <CheckoutExperience />
      </Container>
    </main>
  );
}
