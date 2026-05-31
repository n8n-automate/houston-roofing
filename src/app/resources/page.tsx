import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import CTASection from "@/components/shared/CTASection";
import ScrollReveal from "@/components/shared/ScrollReveal";

export const metadata: Metadata = {
  title: "Commercial Roofing Blog Houston TX | Guides & Cost Information",
  description:
    "Commercial roofing guides, cost information, and system comparisons for Houston TX property owners and facility managers.",
  alternates: { canonical: "/resources" },
};

const RESOURCES = [
  {
    slug: "commercial-roofing-cost-houston",
    title: "Commercial Roofing Cost Guide — Houston TX",
    description: "What does commercial roofing cost in Houston? System-by-system pricing ranges, cost factors, and what to watch for in contractor estimates.",
    category: "Cost & Budgeting",
    readTime: "8 min read",
  },
  {
    slug: "tpo-vs-epdm-vs-pvc-houston",
    title: "TPO vs EPDM vs PVC — Houston Climate Comparison",
    description: "How do the three major single-ply roofing systems compare in Houston's heat, humidity, and hurricane exposure? An objective breakdown.",
    category: "System Guides",
    readTime: "10 min read",
  },
  {
    slug: "storm-damage-insurance-guide",
    title: "Storm Damage & Insurance Claim Guide for Houston Commercial Properties",
    description: "What to do when a storm damages your commercial roof — documentation, adjuster process, temporary repairs, and working with your contractor.",
    category: "Storm & Emergency",
    readTime: "7 min read",
  },
  {
    slug: "commercial-roof-maintenance-checklist",
    title: "Commercial Roof Maintenance Checklist for Houston Property Managers",
    description: "A practical inspection checklist for facility managers — what to look for seasonally, what to document, and when to call a roofer.",
    category: "Maintenance",
    readTime: "5 min read",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <section className="bg-[#0b1823] text-white py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Commercial Roofing Blog</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Guides and articles to help Houston commercial property owners make better roofing decisions.
          </p>
        </div>
      </section>

      <section className="py-10 px-4 bg-[#f5f3ee]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          {RESOURCES.map((resource, i) => (
            <ScrollReveal key={resource.slug} delay={i * 0.1}>
              <Link href={`/resources/${resource.slug}`}>
                <div className="bg-white rounded-xl p-6 border border-gray-100 hover:border-[#c9952a]/40 hover:shadow-md transition-all duration-200 h-full group">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#c9952a] uppercase tracking-wider bg-[#c9952a]/10 px-2 py-0.5 rounded">
                      {resource.category}
                    </span>
                    <span className="text-xs text-gray-400">{resource.readTime}</span>
                  </div>
                  <h2 className="font-bold text-[#0b1823] text-lg mb-2 group-hover:text-[#c9952a] transition-colors leading-tight">
                    {resource.title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{resource.description}</p>
                  <div className="flex items-center gap-1 text-[#c9952a] text-sm font-semibold">
                    <BookOpen className="w-4 h-4" />
                    Read guide <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <CTASection heading="Have a Question Not Covered Here?" />
    </>
  );
}

