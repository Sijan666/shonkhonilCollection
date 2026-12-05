import CategorySection from "@/components/sections/CategorySection";
import HeroSection from "@/components/sections/HeroSection";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import PromoBanner from "@/components/sections/PromoBanner";
import WhyChooseSection from "@/components/sections/WhyChooseSection";
import CollectionShowcase from "@/components/sections/CollectionShowcase";
import BestSellers from "@/components/sections/BestSellers";
import Testimonials from "@/components/sections/Testimonials";
import InstaGallery from "@/components/sections/InstaGallery";
import NewsletterSection from "@/components/sections/NewsletterSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col gap-[56px] overflow-x-clip bg-white">
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <PromoBanner />
      <WhyChooseSection />
      <CollectionShowcase />
      <BestSellers />
      <Testimonials />
      <InstaGallery />
      <NewsletterSection />
      <Footer />
    </main>
  );
}
