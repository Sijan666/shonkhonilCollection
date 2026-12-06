import AtelierInfoColumn from "@/components/contact/AtelierInfoColumn";
import ContactFaqAccordion from "@/components/contact/ContactFaqAccordion";
import ContactInquiryForm from "@/components/contact/ContactInquiryForm";
import Container from "@/components/ui/Container";
import PageBanner from "@/components/ui/PageBanner";
import inter from "@/components/ui/inter";

export const metadata = {
  title: "Contact Us — Shonkhonil",
  description:
    "Connect with the Shonkhonil Client Concierge in Dhaka for bespoke bridal inquiries, sizing assistance, custom tailoring, or order support.",
};

export default function ContactPage() {
  return (
    <main
      className={`${inter} flex min-h-screen flex-col gap-10 overflow-x-clip bg-[#fdfdfd] pb-14 md:gap-14`}
    >
      {/* 1. Editorial Header Banner */}
      <PageBanner
        currentPage="Contact"
        eyebrow="Client Concierge"
        subtitle="Whether you are commissioning a bespoke bridal ensemble, seeking sizing guidance, or tracking an order, our Dhaka atelier is at your service."
        title="We’d Love to Hear From You"
      />

      {/* 2. 2-Column Main Split Layout */}
      <section aria-label="Contact details and inquiry form">
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-5">
              <AtelierInfoColumn />
            </div>
            <div className="min-w-0 lg:col-span-7">
              <ContactInquiryForm />
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Quick Help / FAQ Accordion */}
      <section aria-labelledby="contact-faq-heading">
        <Container className="!px-3.5 md:!px-4 lg:!px-0">
          <div className="rounded-[24px] border border-[#e2e8f0] bg-[#f8fafc] p-5 sm:p-8 lg:p-10">
            <div className="mb-6 flex flex-col gap-2">
              <span className="w-fit rounded-full bg-[#e6f7fc] px-3 py-1 text-[11px] font-semibold tracking-[0.9px] text-[#0f5b78] uppercase">
                Quick Help
              </span>
              <h2
                className="text-[22px] font-bold leading-snug text-[#091b36] sm:text-[28px]"
                id="contact-faq-heading"
              >
                Frequently Asked Questions
              </h2>
              <p className="max-w-2xl text-[13px] leading-6 text-[#64748b] sm:text-[14px]">
                Answers to common questions about Dhaka &amp; nationwide
                delivery, Cash on Delivery, exchanges, and custom measurements.
              </p>
            </div>

            <ContactFaqAccordion />
          </div>
        </Container>
      </section>
    </main>
  );
}
