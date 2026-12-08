import Container from "@/components/ui/Container";
import PageBanner from "@/components/ui/PageBanner";

const privacySections = [
  {
    title: "Information We Collect",
    body: "When you place an order or contact the atelier, we collect the contact, delivery, and order details needed to serve you. Account details and saved preferences help us make your visits more convenient.",
  },
  {
    title: "How We Use Your Details",
    body: "We use your information to confirm orders, arrange delivery, respond to inquiries, and provide care for your Shonkhonil pieces. We do not sell personal information to third parties.",
  },
  {
    title: "Order & Payment Security",
    body: "Order and account information is handled with care and limited to the purpose of serving your request. Payment methods are presented at checkout; card or wallet payments should only be completed through authorized payment channels.",
  },
  {
    title: "Your Privacy Rights",
    body: "You may request access to, correction of, or deletion of personal details associated with your account. You may also ask us to stop sending non-essential communications at any time.",
  },
  {
    title: "Contact Information",
    body: "For privacy questions or requests, contact the Shonkhonil Client Concierge at concierge@shonkhonil.com or visit the Banani atelier during opening hours.",
  },
];

export const metadata = {
  title: "Privacy Policy — Shonkhonil",
  description: "How Shonkhonil protects and respects personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#f8fafc] pb-14">
      <PageBanner
        currentPage="Privacy Policy"
        eyebrow="LEGAL & PRIVACY"
        subtitle="How Shonkhonil protects and respects your personal information."
        title="Privacy Policy"
      />
      <Container className="py-10 md:py-14">
        <PolicyContent sections={privacySections} />
      </Container>
    </main>
  );
}

function PolicyContent({ sections }) {
  return (
    <div className="mx-auto grid max-w-4xl min-w-0 gap-4">
      {sections.map((section, index) => (
        <section className="rounded-2xl border border-[#e2e8f0] bg-white p-5 sm:p-7" key={section.title}>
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
    </div>
  );
}
