import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import UniformCategories from "@/components/UniformCategories";
import HowItWorks from "@/components/HowItWorks";
import CustomizationOptions from "@/components/CustomizationOptions";
import WhyChooseUs from "@/components/WhyChooseUs";
import CatalogueShowcase from "@/components/CatalogueShowcase";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <UniformCategories />
        <HowItWorks />
        <CustomizationOptions />
        <WhyChooseUs />
        <CatalogueShowcase />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
