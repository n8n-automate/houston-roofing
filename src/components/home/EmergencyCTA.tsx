import { Phone, Cloud, Zap, Clock, MapPin, ShieldCheck } from "lucide-react";
import { BUSINESS, CTA_EMERGENCY } from "@/lib/constants";
import ScrollReveal from "@/components/shared/ScrollReveal";

const indicators = [
  { icon: Clock,      label: "< 2 hr avg. response" },
  { icon: MapPin,     label: "Greater Houston coverage" },
  { icon: ShieldCheck,label: "Licensed & insured crews" },
];

export default function EmergencyCTA() {
  return (
    <section className="py-10 px-4 bg-[#c9952a]">
      <div className="max-w-6xl mx-auto">
        <div className="border border-white/30 rounded-2xl p-8 grid md:grid-cols-2 gap-8 items-center">

          {/* ── Left column ── */}
          <ScrollReveal>
            {/* Badge row: icons + label + LIVE pill */}
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <Cloud className="w-8 h-8 text-white" />
              <Zap className="w-6 h-6 text-white/70" />
              <span className="text-white font-semibold">Storm Damage &amp; Emergency Roofing</span>

              {/* LIVE indicator */}
              <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-widest ml-auto">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                </span>
                Live
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Houston Storm Season Never Sleeps. Neither Do We.
            </h2>
            <p className="text-white/75 leading-relaxed mb-6">
              Houston averages 50+ inches of annual rainfall and sits in one of the most
              hurricane-exposed metro areas in the U.S. When a storm damages your commercial
              roof, every hour of delay is damage compounding. Our emergency line is answered
              24 hours a day, seven days a week.
            </p>

            {/* Emergency stat chips */}
            <div className="flex flex-wrap gap-2">
              {indicators.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 bg-white/15 border border-white/25 text-white text-sm font-medium px-3 py-1.5 rounded-full backdrop-blur-sm"
                >
                  <Icon className="w-3.5 h-3.5 text-white/55" />
                  {label}
                </span>
              ))}
            </div>
          </ScrollReveal>

          {/* ── Right column ── */}
          <ScrollReveal delay={0.2} className="flex flex-col items-start md:items-center gap-4">

            {/* "Line open" status badge */}
            <div className="flex items-center gap-2 bg-white/15 border border-white/25 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-80" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
              </span>
              Emergency Line Open — Available Now
            </div>

            {/* CTA button */}
            <a
              href={`tel:${BUSINESS.phones.emergency.raw}`}
              className="inline-flex items-center gap-3 bg-white text-[#c9952a] font-bold px-8 py-5 rounded-xl text-xl hover:bg-gray-100 transition-all duration-200 hover:scale-[1.02] shadow-xl w-full md:w-auto justify-center"
            >
              {/* Pulsing ring around icon */}
              <span className="relative flex h-6 w-6 shrink-0">
                <span
                  className="absolute inset-0 rounded-full bg-[#c9952a]/30"
                  style={{ animation: "pulse-ring 1.4s ease-out infinite" }}
                />
                <Phone className="relative w-6 h-6" />
              </span>
              <span>
                {CTA_EMERGENCY}
                <span className="block text-base font-semibold text-gray-700">
                  {BUSINESS.phones.emergency.number}
                </span>
              </span>
            </a>

            <p className="text-white/75 text-sm text-center">
              Storm damage? Active leak? Call now — we respond same-day across Greater Houston.
            </p>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
