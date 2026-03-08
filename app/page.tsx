import Hero from "@/components/Hero";
import BrandShowcase from "@/components/BrandShowcase";
import RecentLaunches from "@/components/RecentLaunches";
import Products from "@/components/Products";
import EMISection from "@/components/EMISection";
import WhyChooseUs from "@/components/WhyChooseUs";
import CustomerReviews from "@/components/CustomerReviews";
import StoreLocation from "@/components/StoreLocation";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen overflow-hidden">
      <Hero />
      <BrandShowcase />
      <RecentLaunches />
      <Products />
      <EMISection />
      <WhyChooseUs />
      <CustomerReviews />
      <StoreLocation />
      <Contact />
    </main>
  );
}
