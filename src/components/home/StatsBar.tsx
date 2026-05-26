"use client";

import { BUSINESS } from "@/lib/constants";
import AnimatedCounter from "@/components/shared/AnimatedCounter";

export default function StatsBar() {
  const stats = BUSINESS.stats.filter((s) => s.label !== "Emergency Response");
  return (
    <section className="bg-[#8b95a5] py-2.5 px-4 border-y border-white/10">
      <div className="max-w-6xl mx-auto flex items-center justify-center divide-x divide-white/25 flex-wrap">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center gap-2 px-6 py-0.5">
            <span className="text-lg font-bold text-white leading-none">
              <AnimatedCounter value={stat.value} label={stat.label} />
            </span>
            <span className="text-xs text-white/75 font-medium leading-tight">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
