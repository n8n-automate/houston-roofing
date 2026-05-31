"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { BUSINESS, CTA_PRIMARY } from "@/lib/constants";
import { SERVICES } from "@/lib/services";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: SERVICES.map((s) => ({
      label: s.shortTitle,
      href: `/services/${s.slug}`,
    })),
  },
  { label: "Projects", href: "/projects" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Blog", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white text-[#0b1823] sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-tight" aria-label="Houston Commercial Roofing Home">
          <span className="font-bold text-lg text-[#0b1823] leading-none">Houston Commercial</span>
          <span className="text-[#c9952a] font-semibold text-sm leading-none">Roofing & Coatings</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((link) =>
            link.children ? (
              <div key={link.href} className="relative group">
                <button
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-600 hover:text-[#0b1823] hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {link.label}
                  <ChevronDown className="w-3 h-3" />
                </button>
                <div
                  className="absolute top-full left-0 w-56 bg-white rounded-lg shadow-xl py-1 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-150 z-50"
                >
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0b1823] transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-[#0b1823] hover:bg-gray-100 rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4 ml-4 pl-4 border-l border-gray-200">
          <a
            href={`tel:${BUSINESS.phones.main.raw}`}
            className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-[#0b1823] transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#c9952a]" />
            {BUSINESS.phones.main.number}
          </a>
          <Link
            href="/contact"
            className="bg-[#c9952a] text-white font-semibold px-5 py-2 rounded-lg text-sm hover:bg-[#a87820] transition-all duration-200 hover:scale-[1.02] whitespace-nowrap"
          >
            {CTA_PRIMARY}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 text-gray-600 hover:text-[#0b1823]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 pb-4">
          <nav className="flex flex-col px-4 pt-2">
            {NAV_LINKS.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  className="block py-3 text-gray-700 hover:text-[#0b1823] font-medium border-b border-gray-100"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="pl-4">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block py-2 text-sm text-gray-500 hover:text-[#0b1823] border-b border-gray-50"
                        onClick={() => setOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a
                href={`tel:${BUSINESS.phones.main.raw}`}
                className="flex items-center gap-2 text-gray-600 hover:text-[#0b1823]"
              >
                <Phone className="w-4 h-4" />
                {BUSINESS.phones.main.number}
              </a>
              <Link
                href="/contact"
                className="bg-[#c9952a] text-white font-semibold px-5 py-3 rounded-lg text-center hover:bg-[#a87820] transition-colors"
                onClick={() => setOpen(false)}
              >
                {CTA_PRIMARY}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
