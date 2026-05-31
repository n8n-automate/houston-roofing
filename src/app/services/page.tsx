import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/lib/services";
import { FAQ_ITEMS } from "@/lib/faq";
import FAQSchema from "@/components/schema/FAQSchema";
import FAQAccordion from "@/components/shared/FAQAccordion";
import CTASection from "@/components/shared/CTASection";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Commercial Roofing Services Houston TX | Licensed Contractor",
  description:
    "Full commercial roofing services in Houston TX — TPO, roof coatings, emergency repair, roof replacement, maintenance plans, and more. Manufacturer-authorized contractor.",
  alternates: { canonical: "/services" },
};

const SERVICE_FAQ = FAQ_ITEMS.filter((f) => f.category === "Services");

export default function ServicesPage() {
  return (
    <>
      <FAQSchema items={SERVICE_FAQ} />

      <section className="bg-[#0b1823] text-white py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <nav className="text-sm text-gray-400 mb-4">
            <span>Home</span> <span className="mx-2">›</span> <span className="text-gray-200">Services</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Commercial Roofing Services</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Manufacturer-authorized installation, repair, replacement, and maintenance for commercial and industrial properties across Greater Houston.
          </p>
        </div>
      </section>

      <section className="py-10 px-4 bg-[#f5f3ee]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => (
            <ScrollReveal key={service.slug} delay={i * 0.07}>
              <Link href={`/services/${service.slug}`}>
                <div className="bg-white rounded-xl p-6 border border-gray-100 hover:border-[#c9952a]/40 hover:shadow-md transition-all duration-200 h-full group cursor-pointer">
                  <h2 className="font-bold text-[#0b1823] text-lg mb-2 group-hover:text-[#c9952a] transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.description}</p>
                  <div className="flex items-center gap-1 text-[#c9952a] text-sm font-semibold">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="py-10 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#0b1823] mb-8">Common Questions</h2>
          <FAQAccordion items={SERVICE_FAQ} />
        </div>
      </section>

      <CTASection />
    </>
  );
}

