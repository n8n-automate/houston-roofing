import type { Metadata } from "next";
import { Shield, Award, MapPin, Clock, CheckCircle } from "lucide-react";
import CTASection from "@/components/shared/CTASection";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us | Licensed Houston Commercial Roofing Contractor",
  description:
    "About Houston Commercial Roofing and Coatings — 20+ years, owner-operated, manufacturer-authorized by Genflex, CertainTeed, Carlisle, and Johns Manville. Two Houston locations.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#2c3e50] text-white py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <nav className="text-sm text-gray-400 mb-4">
            <span>Home</span> <span className="mx-2">›</span> <span className="text-gray-200">About</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Houston Commercial Roofing and Coatings</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Owner-operated. Manufacturer-authorized. Two Houston locations serving Greater Houston since 2004.
          </p>
        </div>
      </section>

      <section className="py-10 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal>
            <div className="section-divider mb-4" />
            <h2 className="text-3xl font-bold text-[#2c3e50] mb-6">20+ Years of Houston Commercial Roofing</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Houston Commercial Roofing and Coatings was founded in 2004 with a single focus: to provide Greater Houston&apos;s
                commercial property owners with roofing systems they can actually rely on — backed by manufacturer warranties
                that mean something.
              </p>
              <p>
                We are an owner-operated, family business. That means every job carries the owner&apos;s name, not just a franchise
                guarantee. It means we&apos;re available when something goes wrong — and we have the institutional knowledge of Houston&apos;s
                weather patterns, building stock, and roofing conditions that only two decades in one market can provide.
              </p>
              <p>
                Our authorization from Genflex, CertainTeed, Carlisle, and Johns Manville is the result of years of consistent
                installation quality and factory-trained crews. Most local commercial roofing companies cannot obtain or maintain
                authorization from even one Tier-1 manufacturer. We hold four — enabling us to offer extended NDL (No Dollar Limit)
                system warranties that non-authorized contractors simply cannot match.
              </p>
              <p>
                Our values are simple: integrity, loyalty, and pride in the work. We&apos;re not the cheapest option in Houston — and
                we&apos;re not trying to be. We&apos;re the right option for commercial property owners who need a roof that performs,
                a warranty that&apos;s worth the paper it&apos;s on, and a contractor who answers the phone.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="space-y-6">
            {/* Credentials card */}
            <div className="bg-[#f8f9fa] rounded-2xl p-6 border border-gray-200">
              <h3 className="font-bold text-[#2c3e50] text-lg mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#e8651b]" />
                Credentials & Certifications
              </h3>
              <ul className="space-y-2">
                {BUSINESS.certifications.map((cert) => (
                  <li key={cert} className="flex items-center gap-2 text-gray-700 text-sm">
                    <CheckCircle className="w-4 h-4 text-[#2d7d46] flex-shrink-0" />
                    {cert}
                  </li>
                ))}
                <li className="flex items-center gap-2 text-gray-700 text-sm">
                  <CheckCircle className="w-4 h-4 text-[#2d7d46] flex-shrink-0" />
                  COI available upon request for vendor approval processes
                </li>
              </ul>
            </div>

            {/* Manufacturer auth */}
            <div className="bg-[#2c3e50] text-white rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#e8651b]" />
                Manufacturer Authorizations
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {BUSINESS.manufacturers.map((mfr) => (
                  <div key={mfr.name} className="bg-white/10 rounded-lg p-3">
                    <div className="font-bold text-[#e8651b]">{mfr.name}</div>
                    <div className="text-xs text-gray-400 mt-1">Authorized Installer</div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-400 mt-4">
                Authorization enables NDL warranties of 15–20 years — coverage non-authorized contractors cannot offer.
              </p>
            </div>

            {/* Locations */}
            <div className="bg-[#f8f9fa] rounded-2xl p-6 border border-gray-200">
              <h3 className="font-bold text-[#2c3e50] text-lg mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#e8651b]" />
                Two Houston Locations
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-bold text-[#e8651b] uppercase tracking-wider mb-1">
                    {BUSINESS.locations.primary.label}
                  </div>
                  <p className="text-sm text-gray-700">{BUSINESS.locations.primary.full}</p>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#e8651b] uppercase tracking-wider mb-1">
                    {BUSINESS.locations.secondary.label}
                  </div>
                  <p className="text-sm text-gray-700">{BUSINESS.locations.secondary.full}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4 text-[#e8651b]" />
                {BUSINESS.hours.weekdays}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        heading="Ready to Work with Houston's Most Credentialed Commercial Roofer?"
        subheading="Free on-site estimate. 2-hour response. No obligation."
      />
    </>
  );
}

