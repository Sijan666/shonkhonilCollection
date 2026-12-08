import Container from "@/components/ui/Container";
import PageBanner from "@/components/ui/PageBanner";
import ProfileDashboard from "@/components/profile/ProfileDashboard";

export const metadata = {
  title: "My Profile — Shonkhonil",
  description: "Manage your Shonkhonil member profile, orders, addresses, and security.",
};

export default function ProfilePage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#f8fafc] pb-14">
      <PageBanner
        currentPage="Profile"
        eyebrow="MEMBER ATELIER"
        subtitle="Your personal space to manage atelier details, orders, and delivery preferences."
        title="My Profile"
      />
      <Container className="!px-0 py-10 md:!px-4 md:py-14 lg:!px-0">
        <ProfileDashboard />
      </Container>
    </main>
  );
}
