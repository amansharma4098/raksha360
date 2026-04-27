import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import Stats from "@/components/Stats";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesSection />
      <WhyChooseUs />
      <Testimonials />
      <CTABanner />
    </>
  );
}
