import type { Metadata } from "next";
import { FAQ_ITEMS } from "@/lib/faq";
import FAQSchema from "@/components/schema/FAQSchema";
import CTASection from "@/components/shared/CTASection";
import FAQAccordion from "@/components/shared/FAQAccordion";

export const metadata: Metadata = {
  title: "FAQ: Commercial Roofing Houston TX | Common Questions",
  description:
    "Answers to the most common questions about commercial roofing in Houston TX — services, warranties, licensing, energy savings, and more.",
  alternates: { canonical: "/faq" },
};

const CATEGORIES = Array.from(new Set(FAQ_ITEMS.map((f) => f.category)));

export default function FAQPage() {
  return (
    <>
      <FAQSchema items={FAQ_ITEMS} />

      <section className="bg-[#0b1823] text-white py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <nav className="text-sm text-gray-400 mb-4">
            <span>Home</span> <span className="mx-2">›</span> <span className="text-gray-200">FAQ</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-300">
            Answers to the most common questions about commercial roofing in Houston TX.
          </p>
        </div>
      </section>

      <section className="py-10 px-4 bg-[#f5f3ee]">
        <div className="max-w-4xl mx-auto space-y-12">
          {CATEGORIES.map((category) => (
            <div key={category}>
              <h2 className="text-2xl font-bold text-[#0b1823] mb-6 pb-3 border-b-2 border-[#c9952a]/30">
                {category}
              </h2>
              <FAQAccordion items={FAQ_ITEMS.filter((f) => f.category === category)} />
            </div>
          ))}
        </div>
      </section>

      <CTASection
        heading="Still have questions? Talk to us directly."
        subheading="Free on-site estimate. We respond within 2 business hours."
      />
    </>
  );
}

