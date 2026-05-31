import Link from "next/link";
import { Sun, TrendingDown, DollarSign, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const BENEFITS = [
  { icon: Sun, text: "Reflects up to 85% of solar energy" },
  { icon: TrendingDown, text: "Reduces rooftop temps by 40–60°F" },
  { icon: DollarSign, text: "10–25% reduction in cooling costs" },
];

export default function EnergyStar() {
  return (
    <section className="py-12 px-4 bg-[#0b1823] text-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 bg-[#c9952a]/20 border border-[#c9952a]/40 text-[#c9952a] text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              Energy Star Certified · Cool Roof Rating Council
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Cut Your Building&apos;s Energy Costs With a Certified Cool Roof
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Houston commercial buildings lose thousands of dollars annually to cooling inefficiency from heat-absorbing roofs.
              Our Energy Star and Cool Roof certified systems reflect solar energy rather than absorbing it — reducing your HVAC
              load and lowering monthly operating costs for the life of the roof.
            </p>
            <p className="text-gray-300 leading-relaxed mb-8">
              Ask us for a no-cost energy savings estimate alongside your roofing quote. Qualifying systems may also be
              eligible for utility rebates through CenterPoint Energy.
            </p>
            <Link
              href="/services/roof-coatings"
              className="inline-flex items-center gap-2 bg-[#c9952a] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#a87820] transition-all duration-200 hover:scale-[1.02]"
            >
              Learn About Roof Coatings
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="space-y-4">
              {BENEFITS.map((b, i) => {
                const Icon = b.icon;
                return (
                  <div key={i} className="flex items-center gap-4 bg-white/10 rounded-xl p-5">
                    <div className="w-12 h-12 bg-[#c9952a]/20 border border-[#c9952a]/40 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-[#c9952a]" />
                    </div>
                    <p className="font-semibold text-white">{b.text}</p>
                  </div>
                );
              })}

              <div className="bg-[#c9952a]/10 border border-[#c9952a]/30 rounded-xl p-5 mt-6">
                <p className="text-sm text-gray-300">
                  <strong className="text-white">CenterPoint Energy Rebate Eligible.</strong> Qualifying reflective
                  roofing systems may receive utility rebates in CenterPoint&apos;s Houston service territory. Ask us for
                  details when requesting your estimate.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
