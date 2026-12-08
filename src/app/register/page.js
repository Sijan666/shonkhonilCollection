import AuthShowcasePanel from "@/components/auth/AuthShowcasePanel";
import RegisterForm from "@/components/auth/RegisterForm";
import PageBanner from "@/components/ui/PageBanner";

export const metadata = {
  title: "Create an Account — Shonkhonil",
  description: "Create your Shonkhonil member account.",
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#f8fafc] pb-14">
      <PageBanner
        currentPage="Register"
        eyebrow="JOIN THE ATELIER"
        subtitle="Create your member profile for thoughtful service and a closer connection to our craft."
        title="Create Your Account"
      />
      <div className="px-3.5 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pt-12">
        <AuthShowcasePanel>
          <RegisterForm />
        </AuthShowcasePanel>
      </div>
    </main>
  );
}
