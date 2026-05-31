import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Shield, Star } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { SERVICES } from "@/lib/services";
import { CITIES } from "@/lib/cities";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path style={{ fill: "#1877F2" }} d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <defs>
        <linearGradient id="ig-footer-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFDC80"/>
          <stop offset="25%" stopColor="#FCAF45"/>
          <stop offset="50%" stopColor="#F77737"/>
          <stop offset="75%" stopColor="#C13584"/>
          <stop offset="100%" stopColor="#833AB4"/>
        </linearGradient>
      </defs>
      <path style={{ fill: "url(#ig-footer-grad)" }} d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path style={{ fill: "#0A66C2" }} d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path style={{ fill: "#FF0000" }} d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: "Facebook", href: BUSINESS.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: BUSINESS.social.instagram, Icon: InstagramIcon },
  { label: "LinkedIn", href: BUSINESS.social.linkedin, Icon: LinkedInIcon },
  { label: "YouTube", href: BUSINESS.social.youtube, Icon: YouTubeIcon },
];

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
          <div className="flex gap-2">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Icon />
              </a>
            ))}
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
