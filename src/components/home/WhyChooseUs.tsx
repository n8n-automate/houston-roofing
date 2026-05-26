import { ShieldCheck, Clock, Award, Zap, Building, Users } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const REASONS = [
  {
    icon: Award,
    title: "Manufacturer-Authorized — Extended Warranties",
    desc: "Authorization from Genflex, CertainTeed, Carlisle, and Johns Manville enables NDL warranties of 15–20 years — coverage most local competitors cannot offer.",
  },
  {
    icon: Clock,
    title: "No Business Interruption",
    desc: "We schedule around your operations. Phased installation, off-hours work where needed, and a project manager who coordinates directly with your facilities team.",
  },
  {
    icon: ShieldCheck,
    title: "Energy Star Certified — Lower Operating Costs",
    desc: "Our reflective coating and TPO systems reduce rooftop temperatures by 40–60°F, cutting HVAC loads and lowering monthly energy costs for the life of the roof.",
  },
  {
    icon: Zap,
    title: "24/7 Emergency Response",
    desc: "Storm damage doesn't wait for business hours. Our emergency line is answered around the clock, and we carry tarping and temporary waterproofing on every truck.",
  },
  {
    icon: Building,
    title: "Two Houston Locations",
    desc: "Our Heights and SW Houston locations let us respond quickly across the full metro — from The Woodlands to Pearland, from Baytown to Katy.",
  },
  {
    icon: Users,
    title: "20+ Years — Owner-Operated",
    desc: "Two decades of Houston commercial roofing means institutional knowledge of local weather patterns, building codes, and the systems that actually hold up in this climate.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-12 px-4 bg-[#f8f9fa]">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="max-w-2xl mb-12">
          <div className="section-divider mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-4">
            Why Houston&apos;s Commercial Property Owners Choose Us
          </h2>
          <p className="text-gray-600">
            We don&apos;t compete on price — we compete on the things that matter when you&apos;re approving a five- or six-figure roofing contract.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REASONS.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <ScrollReveal key={reason.title} delay={i * 0.1}>
                <div className="border-2 border-gray-200 rounded-xl p-6 h-full bg-white shadow-sm hover:border-[#e8651b] hover:shadow-lg transition-all duration-200 group">
                  <div className="w-11 h-11 bg-[#e8651b]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#e8651b]/20 transition-colors">
                    <Icon className="w-5 h-5 text-[#e8651b]" />
                  </div>
                  <h3 className="font-bold text-[#2c3e50] mb-2 group-hover:text-[#e8651b] transition-colors">{reason.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{reason.desc}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
