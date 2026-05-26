import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import ServicesGrid from "@/components/home/ServicesGrid";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ProcessSteps from "@/components/home/ProcessSteps";
import ManufacturerLogos from "@/components/home/ManufacturerLogos";
import EnergyStar from "@/components/home/EnergyStar";
import Testimonials from "@/components/home/Testimonials";
import EmergencyCTA from "@/components/home/EmergencyCTA";
import CTASection from "@/components/shared/CTASection";
import FAQSchema from "@/components/schema/FAQSchema";
import { FAQ_ITEMS } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Commercial Roofing Houston TX | Repairs, TPO & Coatings",
  description:
    "Houston's manufacturer-authorized commercial roofing specialists. 20+ years, two Houston locations, Genflex/CertainTeed/Carlisle/Johns Manville authorized. Emergency 24/7. Free estimate.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <FAQSchema items={FAQ_ITEMS.slice(0, 5)} />
      <Hero />
      <StatsBar />
      <ServicesGrid />
      <WhyChooseUs />
      <ProcessSteps />
      <ManufacturerLogos />
      <EnergyStar />
      <Testimonials />
      <EmergencyCTA />
      <CTASection />
    </>
  );
}
