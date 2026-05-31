"use client";

import { BUSINESS } from "@/lib/constants";
import AnimatedCounter from "@/components/shared/AnimatedCounter";

export default function StatsBar() {
  const stats = BUSINESS.stats.filter((s) => s.label !== "Emergency Response");
  return (
    <section
      className="py-3 px-4 border-y border-[#c9952a]/20"
      style={{
        background: "linear-gradient(135deg, #060e18 0%, #0d1c2c 50%, #060e18 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-center divide-x divide-[#c9952a]/20 flex-wrap">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center gap-2.5 px-6 py-1">
            <span className="text-xl font-bold text-[#c9952a] leading-none tracking-tight">
              <AnimatedCounter value={stat.value} label={stat.label} />
            </span>
            <span className="text-xs text-gray-400 font-medium leading-tight uppercase tracking-wider">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
