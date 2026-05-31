"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Building2, AlertTriangle, Layers, Droplets, Wrench, RefreshCw, ClipboardCheck, Factory } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2, AlertTriangle, Layers, Droplets, Wrench, RefreshCw, ClipboardCheck, Factory,
};

const FEATURED_SERVICES = [
  {
    slug: "emergency-roof-repair",
    title: "Emergency Roof Repair",
    desc: "24/7 emergency response for active leaks, storm damage, and hurricane damage across Greater Houston.",
    icon: "AlertTriangle",
    badge: "24/7",
    image: "/emergency-repair.png",
  },
  {
    slug: "tpo-roofing",
    title: "TPO Roofing",
    desc: "Energy-reflective single-ply TPO systems — the #1 commercial flat roofing choice for Houston's climate.",
    icon: "Layers",
    image: "/tpo-roofing.png",
  },
  {
    slug: "roof-coatings",
    title: "Roof Coatings",
    desc: "Energy Star certified coatings that cut HVAC costs, extend roof life, and may qualify for CenterPoint rebates.",
    icon: "Droplets",
    badge: "Energy Star",
    image: "/roof-coatings.png",
  },
  {
    slug: "roof-repair",
    title: "Roof Repair",
    desc: "Root-cause diagnosis and repair for all commercial roofing system types — emergency and scheduled.",
    icon: "Wrench",
    image: "/roof-repairs.png",
  },
  {
    slug: "commercial-roof-replacement",
    title: "Roof Replacement",
    desc: "Complete commercial tear-off and reroof with manufacturer-authorized installation and extended NDL warranties.",
    icon: "RefreshCw",
    image: "/roof-replacement.png",
  },
  {
    slug: "maintenance-contracts",
    title: "Maintenance Plans",
    desc: "Annual inspection and preventive maintenance contracts that extend roof life and prevent costly emergencies.",
    icon: "ClipboardCheck",
    badge: "Recurring",
    image: "/maintenance-plans.png",
  },
  {
    slug: "industrial-roofing",
    title: "Industrial Roofing",
    desc: "Large-scale roofing for warehouses, manufacturing plants, and distribution centers across Greater Houston.",
    icon: "Factory",
    image: "/industrial-roofing.png",
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-12 px-4 bg-[#f5f3ee]">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="text-center mb-12">
          <div className="section-divider mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-[#0b1823] mb-4">
            Commercial Roofing Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From emergency response to full system replacement — manufacturer-authorized installation
            and 20+ years of Houston commercial roofing expertise.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURED_SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon] || Building2;
            return (
              <ScrollReveal key={service.slug} delay={i * 0.07}>
                <Link href={`/services/${service.slug}`}>
                  <motion.div
                    whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.28)" }}
                    transition={{ duration: 0.2 }}
                    className="relative rounded-xl overflow-hidden h-[280px] cursor-pointer group"
                  >
                    {/* Featured image */}
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />

                    {/* Gradient overlay — transparent top, dark bottom */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.45) 45%, rgba(10,18,28,0.92) 100%)",
                      }}
                    />

                    {/* Badge */}
                    {service.badge && (
                      <span className="absolute top-3 right-3 bg-[#c9952a] text-white text-xs font-bold px-2 py-0.5 rounded-full z-10">
                        {service.badge}
                      </span>
                    )}

                    {/* Card content — pinned to bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                      {/* Icon */}
                      <div className="w-9 h-9 bg-[#c9952a]/90 rounded-lg flex items-center justify-center mb-2">
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="font-bold text-white text-sm mb-1 leading-snug">
                        {service.title}
                      </h3>
                      {/* Description slides up on hover */}
                      <p className="text-xs text-white/75 leading-relaxed line-clamp-2 max-h-0 overflow-hidden opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-300">
                        {service.desc}
                      </p>
                      <div className="mt-2 text-[#c9952a] text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                        Learn more <span>→</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
