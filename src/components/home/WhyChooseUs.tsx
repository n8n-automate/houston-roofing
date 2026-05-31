"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Clock, Award, Zap, Building, Users } from "lucide-react";

const REASONS = [
  {
    icon: Award,
    number: "01",
    title: "Manufacturer-Authorized Warranties",
    highlight: "15–20 Year NDL",
    desc: "Authorization from Genflex, CertainTeed, Carlisle, and Johns Manville enables No-Dollar-Limit warranties — coverage most local competitors simply cannot offer.",
  },
  {
    icon: Clock,
    number: "02",
    title: "Zero Business Interruption",
    highlight: "Phased & Off-Hours",
    desc: "We schedule around your operations. Phased installation, off-hours work where needed, and a dedicated project manager who coordinates directly with your facilities team.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Energy Star Certified",
    highlight: "40–60°F Cooler Roof",
    desc: "Our reflective coating and TPO systems slash rooftop temperatures, cutting HVAC loads and lowering monthly energy costs for the entire life of the roof.",
  },
  {
    icon: Zap,
    number: "04",
    title: "24 / 7 Emergency Response",
    highlight: "On Every Truck",
    desc: "Storm damage doesn't wait for business hours. Our emergency line is live around the clock — tarping and temporary waterproofing ready on every truck, always.",
  },
  {
    icon: Building,
    number: "05",
    title: "Two Houston Locations",
    highlight: "Full Metro Coverage",
    desc: "Heights and SW Houston bases let us reach you fast. From The Woodlands to Pearland, Baytown to Katy — same-day response across the entire metro.",
  },
  {
    icon: Users,
    number: "06",
    title: "Owner-Operated, 20+ Years",
    highlight: "Since 2004",
    desc: "Two decades of Houston commercial roofing means institutional knowledge of local weather patterns, building codes, and the systems that actually hold up in this climate.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function WhyChooseUs() {
  return (
    <section className="relative py-20 px-4 bg-[#0f0f0f] overflow-hidden">
      {/* Giant decorative background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden
      >
        <span className="text-[22vw] font-black text-white/[0.025] leading-none tracking-tighter uppercase whitespace-nowrap">
          WHY US
        </span>
      </div>

      {/* Subtle radial glow top-right */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 80% 10%, rgba(201,149,42,0.07) 0%, transparent 60%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-[#c9952a]/15 border border-[#c9952a]/30 text-[#c9952a] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Why Choose Us
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
            <h2 className="text-3xl md:text-[2.75rem] font-black text-white leading-tight max-w-xl">
              The Standard Local<br />
              <span className="text-[#c9952a]">Competitors Can&apos;t Match</span>
            </h2>
            <p className="text-gray-400 max-w-xs md:text-right text-sm leading-relaxed">
              We don&apos;t compete on price — we compete on the things that matter
              when you&apos;re approving a five- or six-figure roofing contract.
            </p>
          </div>
        </motion.div>

        {/* ── Card mosaic grid ── */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] rounded-2xl overflow-hidden border border-white/[0.06]"
        >
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                variants={cardVariant}
                className="relative bg-[#0f0f0f] p-7 group hover:bg-[#1a1a1a] transition-colors duration-300 overflow-hidden"
              >
                {/* Hover accent bar — sweeps in from left */}
                <div className="absolute top-0 left-0 h-0.5 w-0 group-hover:w-full bg-[#c9952a] transition-all duration-500 ease-out" />

                {/* Big watermark number */}
                <span
                  className="absolute bottom-3 right-4 text-8xl font-black leading-none select-none pointer-events-none transition-colors duration-300"
                  style={{ color: "rgba(255,255,255,0.03)" }}
                  aria-hidden
                >
                  {reason.number}
                </span>

                <div className="relative">
                  {/* Icon row */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 bg-[#c9952a]/10 rounded-xl flex items-center justify-center group-hover:bg-[#c9952a]/20 transition-colors duration-300 shrink-0">
                      <Icon className="w-5 h-5 text-[#c9952a]" />
                    </div>
                    <span className="text-[10px] font-bold text-[#c9952a] uppercase tracking-widest bg-[#c9952a]/10 px-2.5 py-1 rounded-md">
                      {reason.highlight}
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-[0.95rem] mb-2.5 group-hover:text-[#c9952a] transition-colors duration-300 leading-snug">
                    {reason.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors duration-300">
                    {reason.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Bottom trust strip ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-gray-500 font-medium uppercase tracking-widest"
        >
          {[
            "Licensed & Insured — Texas",
            "COI Available on Request",
            "4 Manufacturer Authorizations",
            "Energy Star Partner",
          ].map((item) => (
            <span key={item} className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-[#c9952a] inline-block" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
