import { Phone, Cloud, Zap } from "lucide-react";
import { BUSINESS, CTA_EMERGENCY } from "@/lib/constants";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function EmergencyCTA() {
  return (
    <section className="py-10 px-4 bg-[#e8651b]">
      <div className="max-w-6xl mx-auto">
        <div className="border border-white/30 rounded-2xl p-8 grid md:grid-cols-2 gap-8 items-center">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-4">
              <Cloud className="w-8 h-8 text-white" />
              <Zap className="w-6 h-6 text-white/70" />
              <span className="text-white font-semibold">Storm Damage &amp; Emergency Roofing</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Houston Storm Season Never Sleeps. Neither Do We.
            </h2>
            <p className="text-orange-100 leading-relaxed">
              Houston averages 50+ inches of annual rainfall and sits in one of the most hurricane-exposed metro areas in the U.S.
              When a storm damages your commercial roof, every hour of delay is damage compounding. Our emergency line is answered
              24 hours a day, seven days a week.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="flex flex-col items-start md:items-center gap-4">
            <a
              href={`tel:${BUSINESS.phones.emergency.raw}`}
              className="inline-flex items-center gap-3 bg-white text-[#e8651b] font-bold px-8 py-5 rounded-xl text-xl hover:bg-gray-100 transition-all duration-200 hover:scale-[1.02] shadow-xl w-full md:w-auto justify-center"
            >
              <Phone className="w-6 h-6" />
              <span>
                {CTA_EMERGENCY}
                <span className="block text-base font-semibold text-gray-700">
                  {BUSINESS.phones.emergency.number}
                </span>
              </span>
            </a>
            <p className="text-orange-100 text-sm text-center">
              Storm damage? Active leak? Call now — we respond same-day across Greater Houston.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
