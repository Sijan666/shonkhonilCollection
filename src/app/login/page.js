import AuthShowcasePanel from "@/components/auth/AuthShowcasePanel";
import LoginForm from "@/components/auth/LoginForm";
import PageBanner from "@/components/ui/PageBanner";

export const metadata = {
  title: "Sign In — Shonkhonil",
  description: "Sign in to your Shonkhonil member account.",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#f8fafc] pb-14">
      <PageBanner
        currentPage="Sign In"
        eyebrow="MEMBER ACCESS"
        subtitle="Welcome back to the atelier. Sign in to continue your Shonkhonil experience."
        title="Welcome Back"
      />
      <div className="px-3.5 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pt-12">
        <AuthShowcasePanel>
          <LoginForm />
        </AuthShowcasePanel>
      </div>
    </main>
  );
}
