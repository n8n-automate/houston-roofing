import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, Shield } from "lucide-react";
import EstimateForm from "@/components/shared/EstimateForm";
import { BUSINESS, RESPONSE_PROMISE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Free Commercial Roofing Quote | Houston TX",
  description:
    "Request a free commercial roofing estimate in Houston TX. We respond within 2 business hours. No obligation, no sales pressure. Two Houston locations.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#2c3e50] text-white py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get Your Free Estimate</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Free on-site assessment. Written estimate. No obligation, no sales pressure — just honest answers about what your roof needs.
          </p>
        </div>
      </section>

      {/* Hours bar */}
      <div className="bg-[#e8651b] py-3 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-x-8 gap-y-1 text-white text-sm font-medium">
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Office Hours: Monday–Friday, 7am–6pm
          </span>
          <span className="text-orange-200 hidden sm:inline">·</span>
          <span className="flex items-center gap-2 font-bold">
            <Phone className="w-4 h-4" />
            Emergency Roofing: 24 / 7
          </span>
        </div>
      </div>

      {/* Main content */}
      <section className="py-10 px-4 bg-[#f8f9fa]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-[#2c3e50] mb-2">Request a Free Estimate</h2>
            <p className="text-gray-500 text-sm mb-6">{RESPONSE_PROMISE}</p>
            <EstimateForm />
          </div>

          {/* Contact info */}
          <div className="space-y-6">
            {/* Response promise */}
            <div className="bg-[#2c3e50] text-white rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-2">Our Response Commitment</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">{RESPONSE_PROMISE}</p>
              <p className="text-gray-300 text-sm">
                For active leaks or storm damage, call our emergency line directly — answered 24 hours a day.
              </p>
            </div>

            {/* Locations */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-[#2c3e50] text-lg mb-4">Our Locations</h3>

              <div className="space-y-5">
                <div>
                  <div className="text-xs font-bold text-[#e8651b] uppercase tracking-wider mb-1">
                    {BUSINESS.locations.primary.label}
                  </div>
                  <a
                    href={BUSINESS.locations.primary.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-gray-700 hover:text-[#2c3e50] transition-colors group"
                  >
                    <MapPin className="w-5 h-5 text-[#e8651b] mt-0.5 flex-shrink-0" />
                    <span>{BUSINESS.locations.primary.full}</span>
                  </a>
                </div>

                <div>
                  <div className="text-xs font-bold text-[#e8651b] uppercase tracking-wider mb-1">
                    {BUSINESS.locations.secondary.label}
                  </div>
                  <a
                    href={BUSINESS.locations.secondary.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-gray-700 hover:text-[#2c3e50] transition-colors"
                  >
                    <MapPin className="w-5 h-5 text-[#e8651b] mt-0.5 flex-shrink-0" />
                    <span>{BUSINESS.locations.secondary.full}</span>
                  </a>
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#e8651b] mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <div className="text-xs text-gray-500 mb-0.5">{BUSINESS.phones.main.label}</div>
                      <a href={`tel:${BUSINESS.phones.main.raw}`} className="font-semibold text-[#2c3e50] hover:text-[#e8651b] transition-colors">
                        {BUSINESS.phones.main.number}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#e8651b] mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <div className="text-xs text-gray-500 mb-0.5">{BUSINESS.phones.emergency.label} — 24/7</div>
                      <a href={`tel:${BUSINESS.phones.emergency.raw}`} className="font-semibold text-[#e8651b] hover:text-[#c55415] transition-colors">
                        {BUSINESS.phones.emergency.number}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#e8651b] mt-0.5 flex-shrink-0" />
                    <a href={`mailto:${BUSINESS.email}`} className="text-sm text-gray-700 hover:text-[#2c3e50] transition-colors break-all">
                      {BUSINESS.email}
                    </a>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#e8651b] mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-gray-700">
                      <div>{BUSINESS.hours.weekdays}</div>
                      <div className="text-[#e8651b] font-semibold">{BUSINESS.hours.emergency}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust badges */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-[#2c3e50] mb-3">Credentials</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {BUSINESS.certifications.map((cert) => (
                  <li key={cert} className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-[#2d7d46] flex-shrink-0" />
                    {cert}
                  </li>
                ))}
                <li className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#2d7d46] flex-shrink-0" />
                  COI available upon request
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

