import Link from "next/link";
import Container from "@/components/ui/Container";
import PageBanner from "@/components/ui/PageBanner";

const termsSections = [
  {
    id: "orders-pricing",
    title: "Orders & Pricing in BDT",
    body: "Prices are displayed in Bangladeshi Taka (৳). An order is submitted after you review your selection and provide delivery details. Availability, pricing, and order confirmation are subject to the information shown at checkout.",
  },
  {
    id: "shipping",
    title: "Nationwide Delivery & Returns / Exchanges",
    body: "We arrange delivery across Bangladesh using the address provided at checkout. Delivery estimates can vary by destination and atelier workload. Eligible unworn pieces may be exchanged under the care guidance provided by our Client Concierge; bespoke and custom-fitted pieces may require a separate alteration arrangement.",
  },
  {
    id: "craftsmanship-care",
    title: "Authentic Craftsmanship & Care",
    body: "Our collections celebrate handloom and artisan techniques. Slight variations in weave, embroidery, or finish are part of the character of handcrafted pieces. Follow the garment care instructions supplied with each order to preserve its finish.",
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    body: "Shonkhonil names, imagery, designs, and editorial content are protected materials. They may not be copied, redistributed, or used commercially without written permission.",
  },
];

export const metadata = {
  title: "Terms & Conditions — Shonkhonil",
  description: "Guidelines for shopping, orders, deliveries, and exchanges at Shonkhonil.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#f8fafc] pb-14">
      <PageBanner
        currentPage="Terms & Conditions"
        eyebrow="CLIENT CARE"
        subtitle="Guidelines for shopping, orders, deliveries, and exchanges at Shonkhonil."
        title="Terms & Conditions"
      />
      <Container className="py-10 md:py-14">
        <div className="mx-auto grid max-w-4xl min-w-0 gap-4">
          {termsSections.map((section, index) => (
            <section
              className="scroll-mt-24 rounded-2xl border border-[#e2e8f0] bg-white p-5 sm:p-7"
              id={section.id}
              key={section.id}
            >
              <p className="text-[10px] font-semibold tracking-[1px] text-[#2796b4] uppercase">
                Section {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-2 text-[18px] font-semibold text-[#091b36]">
                {section.title}
              </h2>
              <p className="mt-2 text-[13px] leading-6 text-[#526175]">
                {section.body}
              </p>
            </section>
          ))}
          <p className="px-1 text-[12px] text-[#64748b]">
            Questions about these terms? Visit our{" "}
            <Link className="font-semibold text-[#1684a2] hover:underline" href="/contact">
              Contact page
            </Link>.
          </p>
        </div>
      </Container>
    </main>
  );
}
