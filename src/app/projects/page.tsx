import type { Metadata } from "next";
import CTASection from "@/components/shared/CTASection";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { Building2, MapPin, Layers, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Commercial Roofing Projects Houston TX | Case Studies",
  description:
    "Houston commercial roofing case studies — warehouses, office buildings, retail, and industrial facilities across Greater Houston. Before & after details.",
  alternates: { canonical: "/projects" },
};

const PROJECTS = [
  {
    type: "Distribution Warehouse",
    city: "Pasadena, TX",
    system: "TPO — 60 mil",
    size: "42,000 sq ft",
    challenge: "Recurring membrane failures from improper original installation creating active leaks across 8 locations.",
    solution: "Full tear-off, deck inspection and repair, new Genflex TPO installation with heat-welded seams.",
    result: "Zero leak reports in 24 months post-installation. 15-year NDL manufacturer warranty issued.",
  },
  {
    type: "Office Complex",
    city: "Sugar Land, TX",
    system: "Silicone Roof Coating",
    size: "18,000 sq ft",
    challenge: "Aging modified bitumen system with surface deterioration — replacement cost was the original ask.",
    solution: "Core cuts confirmed sound deck. Silicone coating system restored waterproofing and added reflective surface.",
    result: "Saved client $85,000 vs. full replacement. Energy Star certified. 10-year extended life projection.",
  },
  {
    type: "Retail Strip Center",
    city: "Pearland, TX",
    system: "Modified Bitumen",
    size: "11,500 sq ft",
    challenge: "Ponding water from blocked drainage causing stress on membrane joints across three tenant spaces.",
    solution: "Drainage remediation, slope correction, new modified bitumen cap sheet installation.",
    result: "No ponding reported in subsequent rain seasons. Work completed during low-traffic hours to minimize tenant disruption.",
  },
  {
    type: "Industrial Facility",
    city: "Baytown, TX",
    system: "Built-Up Roofing (BUR)",
    size: "78,000 sq ft",
    challenge: "Legacy BUR system with multiple blister formations and deteriorated flood coat on a high-traffic production roof.",
    solution: "Blister repair, delamination removal, reinforced flood coat with granule surfacing. Phased installation across four weekends.",
    result: "Full production continuity maintained. Roof re-inspected at 18 months — no new failures.",
  },
  {
    type: "Medical Office Building",
    city: "The Woodlands, TX",
    system: "TPO — 80 mil",
    size: "9,200 sq ft",
    challenge: "Flashing failures at HVAC curb penetrations causing water intrusion near electrical equipment.",
    solution: "All-penetration flashing replacement with stainless termination bars, new Carlisle TPO field membrane.",
    result: "No water intrusion in 20 months. COI and warranty documentation provided for property records.",
  },
  {
    type: "Warehouse Campus",
    city: "Katy, TX",
    system: "Metal Roof Coating",
    size: "62,000 sq ft",
    challenge: "Standing seam metal roof with surface rust and sealant failure at seams and ridge caps.",
    solution: "Rust treatment, full seam re-sealing, elastomeric coating system with Energy Star white surface.",
    result: "Waterproofing restored. Rooftop temperature reduction verified. Full replacement deferred 12+ years.",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-[#0b1823] text-white py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <nav className="text-sm text-gray-400 mb-4">
            <span>Home</span> <span className="mx-2">›</span> <span className="text-gray-200">Projects</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Commercial Roofing Projects Across Greater Houston
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Selected projects from our 20+ years of commercial and industrial roofing work in the Houston metro area.
          </p>
        </div>
      </section>

      <section className="py-10 px-4 bg-[#f5f3ee]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full">
                  {/* Header */}
                  <div className="bg-[#0b1823] p-5">
                    <div className="flex items-center gap-2 text-[#c9952a] text-sm font-semibold mb-1">
                      <Building2 className="w-4 h-4" />
                      {project.type}
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <MapPin className="w-3.5 h-3.5" />
                      {project.city}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                      <Layers className="w-4 h-4 text-[#c9952a]" />
                      <span><strong className="text-gray-700">System:</strong> {project.system}</span>
                      <span className="text-gray-300">·</span>
                      <span>{project.size}</span>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div>
                        <div className="font-semibold text-gray-500 text-xs uppercase tracking-wider mb-1">Challenge</div>
                        <p className="text-gray-700">{project.challenge}</p>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-500 text-xs uppercase tracking-wider mb-1">Solution</div>
                        <p className="text-gray-700">{project.solution}</p>
                      </div>
                      <div className="bg-[#2d7d46]/10 rounded-lg p-3">
                        <div className="font-semibold text-[#2d7d46] text-xs uppercase tracking-wider mb-1">Result</div>
                        <div className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-[#2d7d46] mt-0.5 flex-shrink-0" />
                          <p className="text-gray-700">{project.result}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading="Have a Project in Mind?"
        subheading="Free on-site assessment. Written estimate. We respond within 2 business hours."
      />
    </>
  );
}

