import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Globe, Shield, Star } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { SERVICES } from "@/lib/services";
import { CITIES } from "@/lib/cities";

const RESOURCE_LINKS = [
  { label: "Roofing Cost Guide", href: "/resources/commercial-roofing-cost-houston" },
  { label: "TPO vs EPDM vs PVC", href: "/resources/tpo-vs-epdm-vs-pvc-houston" },
  { label: "Storm Damage & Insurance", href: "/resources/storm-damage-insurance-guide" },
  { label: "Maintenance Checklist", href: "/resources/commercial-roof-maintenance-checklist" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white text-gray-600 border-t-4 border-[#c9952a]">
      {/* Trust bar */}
      <div className="bg-gray-50 border-b border-gray-200 py-4 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm">
          <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-[#c9952a]" />Licensed & Insured — Texas</span>
          <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-[#c9952a]" />4 Manufacturer Authorizations</span>
          <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-[#c9952a]" />Energy Star Certified</span>
          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#c9952a]" />24/7 Emergency Response</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Company info */}
        <div>
          <div className="mb-4">
            <span className="block font-bold text-[#0b1823] text-lg leading-none">Houston Commercial</span>
            <span className="block text-[#c9952a] font-semibold">Roofing & Coatings</span>
          </div>
          <p className="text-sm leading-relaxed mb-4">
            Manufacturer-authorized commercial roofing contractor serving Greater Houston since 2004. Two locations. Four manufacturer authorizations.
          </p>
          <div className="flex gap-3">
            <a href={BUSINESS.social.facebook} target="_blank" rel="noopener noreferrer"
              className="p-2 bg-gray-100 rounded-lg hover:bg-[#c9952a] hover:text-white transition-colors" aria-label="Facebook">
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Contact & Locations */}
        <div>
          <h3 className="font-bold text-[#0b1823] mb-4">Contact & Locations</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <span className="text-[#c9952a] font-semibold block text-xs uppercase tracking-wider mb-0.5">
                {BUSINESS.locations.primary.label}
              </span>
              <a
                href={BUSINESS.locations.primary.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-[#0b1823] transition-colors"
              >
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#c9952a]" />
                {BUSINESS.locations.primary.full}
              </a>
            </li>
            <li>
              <span className="text-[#c9952a] font-semibold block text-xs uppercase tracking-wider mb-0.5">
                {BUSINESS.locations.secondary.label}
              </span>
              <a
                href={BUSINESS.locations.secondary.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-[#0b1823] transition-colors"
              >
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#c9952a]" />
                {BUSINESS.locations.secondary.full}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 flex-shrink-0 text-[#c9952a]" />
              <div>
                <a href={`tel:${BUSINESS.phones.main.raw}`} className="hover:text-[#0b1823] transition-colors block">
                  {BUSINESS.phones.main.number} <span className="text-gray-400">({BUSINESS.phones.main.label})</span>
                </a>
                <a href={`tel:${BUSINESS.phones.emergency.raw}`} className="hover:text-[#0b1823] transition-colors block">
                  {BUSINESS.phones.emergency.number} <span className="text-gray-400">({BUSINESS.phones.emergency.label})</span>
                </a>
              </div>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 flex-shrink-0 text-[#c9952a]" />
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-[#0b1823] transition-colors break-all">
                {BUSINESS.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#c9952a]" />
              <div>
                <div>{BUSINESS.hours.weekdays}</div>
                <div className="text-[#c9952a] font-semibold">{BUSINESS.hours.emergency}</div>
              </div>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-bold text-[#0b1823] mb-4">Services</h3>
          <ul className="space-y-2 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-[#0b1823] hover:translate-x-1 transition-all inline-block">
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Service Areas */}
        <div>
          <h3 className="font-bold text-[#0b1823] mb-4">Service Areas</h3>
          <ul className="space-y-2 text-sm">
            {CITIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/service-areas/${c.slug}`} className="hover:text-[#0b1823] hover:translate-x-1 transition-all inline-block">
                  {c.name}, TX
                </Link>
              </li>
            ))}
            <li>
              <Link href="/service-areas" className="text-[#c9952a] hover:text-[#a87820] font-medium">
                + 12 more areas →
              </Link>
            </li>
          </ul>
        </div>

        {/* Blog */}
        <div>
          <h3 className="font-bold text-[#0b1823] mb-4">Blog</h3>
          <ul className="space-y-2 text-sm">
            {RESOURCE_LINKS.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="hover:text-[#0b1823] hover:translate-x-1 transition-all inline-block">
                  {r.label}
                </Link>
              </li>
            ))}
            <li className="pt-1">
              <Link href="/resources" className="text-[#c9952a] hover:text-[#a87820] font-medium">
                All guides →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 px-4 bg-[#060e18]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div>
            © {year} {BUSINESS.name}. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-gray-300 transition-colors">About</Link>
            <Link href="/contact" className="hover:text-gray-300 transition-colors">Contact</Link>
            <Link href="/faq" className="hover:text-gray-300 transition-colors">FAQ</Link>
            <Link href="/resources" className="hover:text-gray-300 transition-colors">Blog</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
