"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Shield, CheckCircle } from "lucide-react";
import { BUSINESS, CTA_PRIMARY, RISK_REVERSAL } from "@/lib/constants";

const TRUST_POINTS = [
  "4 Manufacturer Authorizations",
  "20+ Years in Houston",
  "Energy Star Certified",
  "Two Houston Locations",
];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.4; // slightly faster playback
    }
  }, []);

  return (
    <section className="relative text-white overflow-hidden min-h-[520px] md:min-h-[580px]">
      {/* Background video — brightness boosted here only, overlays keep text safe */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src="/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        style={{
          willChange: "transform",
          filter: "brightness(1.4) contrast(1.05)",
        }}
      />

      {/* Primary dark overlay — left-heavy so text column stays readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(10,18,28,0.88) 0%, rgba(20,32,46,0.80) 45%, rgba(29,43,58,0.65) 100%)",
        }}
      />

      {/* Subtle accent overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(at 20% 60%, #e8651b 0px, transparent 45%), radial-gradient(at 80% 30%, #3d566e 0px, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-10 md:py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 bg-[#e8651b]/20 border border-[#e8651b]/40 text-[#e8651b] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              <Shield className="w-4 h-4" />
              Manufacturer-Authorized · Storm-Ready Since 2004
            </div>

            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4"
              style={{ textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}
            >
              Houston&apos;s{" "}
              <span className="text-[#e8651b]">Commercial Roofing</span>{" "}
              Specialists
            </h1>

            <p
              className="text-lg text-gray-200 mb-3 leading-relaxed"
              style={{ textShadow: "0 1px 6px rgba(0,0,0,0.5)" }}
            >
              Two Houston locations. Four manufacturer authorizations. 20+ years protecting
              Greater Houston&apos;s commercial properties.
            </p>

            {/* Trust points */}
            <div className="grid grid-cols-2 gap-2 mb-5">
              {TRUST_POINTS.map((point) => (
                <div key={point} className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle className="w-4 h-4 text-[#e8651b] flex-shrink-0" />
                  {point}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#e8651b] text-white font-bold px-7 py-3 rounded-lg text-base hover:bg-[#c55415] transition-all duration-200 hover:scale-[1.02] shadow-xl"
              >
                {CTA_PRIMARY}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={`tel:${BUSINESS.phones.emergency.raw}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-bold px-7 py-3 rounded-lg text-base hover:bg-white hover:text-[#2c3e50] transition-all duration-200"
              >
                <Phone className="w-5 h-5" />
                <span>
                  Emergency 24/7
                  <span className="block text-xs font-normal opacity-80">
                    {BUSINESS.phones.emergency.number}
                  </span>
                </span>
              </a>
            </div>

            <p className="text-xs text-gray-500">{RISK_REVERSAL}</p>
          </motion.div>

          {/* Right: Contact card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
              <h2 className="text-lg font-bold mb-4 text-white">Contact Us Now</h2>

              <div className="space-y-3 mb-5">
                <div className="bg-white/10 rounded-xl p-3">
                  <div className="text-xs text-[#e8651b] font-semibold uppercase tracking-wider mb-1">
                    Main Office
                  </div>
                  <a
                    href={`tel:${BUSINESS.phones.main.raw}`}
                    className="text-xl font-bold text-white hover:text-[#e8651b] transition-colors"
                  >
                    {BUSINESS.phones.main.number}
                  </a>
                  <div className="text-xs text-gray-400 mt-1">{BUSINESS.hours.weekdays}</div>
                </div>

                <div className="bg-[#e8651b]/20 border border-[#e8651b]/40 rounded-xl p-3">
                  <div className="text-xs text-[#e8651b] font-semibold uppercase tracking-wider mb-1">
                    Emergency / 24h Field Line
                  </div>
                  <a
                    href={`tel:${BUSINESS.phones.emergency.raw}`}
                    className="text-xl font-bold text-white hover:text-[#e8651b] transition-colors"
                  >
                    {BUSINESS.phones.emergency.number}
                  </a>
                  <div className="text-sm text-[#e8651b] font-medium mt-1">Available 24 / 7</div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-3 space-y-2 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#e8651b]" />
                  Licensed & Insured — Texas
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#e8651b]" />
                  COI available upon request
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
