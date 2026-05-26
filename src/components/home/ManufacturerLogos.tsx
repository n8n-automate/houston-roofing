import ScrollReveal from "@/components/shared/ScrollReveal";
import { BUSINESS } from "@/lib/constants";

const BRAND_COLORS: Record<string, { bg: string; icon: string; label: string }> = {
  Genflex:       { bg: "#CC2127", icon: "#fff", label: "G" },
  CertainTeed:   { bg: "#005B99", icon: "#fff", label: "CT" },
  Carlisle:      { bg: "#003087", icon: "#fff", label: "C" },
  "Johns Manville": { bg: "#AE1C2A", icon: "#fff", label: "JM" },
};

export default function ManufacturerLogos() {
  return (
    <section className="py-12 px-4 bg-[#f8f9fa]">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="text-center mb-4">
          <div className="section-divider mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-4">
            Manufacturer-Authorized Installer
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="max-w-3xl mx-auto text-center mb-12">
          <div className="bg-[#2c3e50]/5 border border-[#2c3e50]/10 rounded-xl p-6">
            <p className="text-gray-700 leading-relaxed">
              <strong className="text-[#2c3e50]">Most local competitors cannot obtain Tier-1 manufacturer authorization.</strong>{" "}
              It requires demonstrated installation quality, factory-trained crews, and ongoing compliance with manufacturer standards.
              Our authorization from four industry leaders enables NDL (No Dollar Limit) system warranties of 15–20 years — protection
              that non-authorized contractors simply cannot offer their clients.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BUSINESS.manufacturers.map((mfr, i) => (
            <ScrollReveal key={mfr.name} delay={i * 0.1}>
              <div className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:border-[#e8651b]/40 hover:shadow-md transition-all duration-200">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 font-bold text-base tracking-tight"
                  style={{ backgroundColor: BRAND_COLORS[mfr.name]?.bg ?? "#2c3e50", color: BRAND_COLORS[mfr.name]?.icon ?? "#fff" }}
                >
                  {BRAND_COLORS[mfr.name]?.label ?? mfr.name.charAt(0)}
                </div>
                <h3 className="font-bold text-[#2c3e50] text-lg mb-2">{mfr.name}</h3>
                <p className="text-sm text-gray-600">{mfr.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
