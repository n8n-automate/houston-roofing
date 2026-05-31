import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Phone } from "lucide-react";
import { BUSINESS, CTA_PRIMARY } from "@/lib/constants";

interface Crumb {
  label: string;
  href?: string;
}

interface Props {
  heading: string;
  subheading?: string;
  crumbs?: Crumb[];
  showCTA?: boolean;
  image?: string;
}

export default function PageHero({ heading, subheading, crumbs = [], showCTA = true, image }: Props) {
  return (
    <section className="relative text-white py-10 md:py-16 px-4 overflow-hidden">
      {/* Background: image with dark overlay, or solid colour fallback */}
      {image ? (
        <>
          <Image
            src={image}
            alt=""
            fill
            className="object-cover brightness-110"
            priority
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, rgba(20,32,44,0.42) 0%, rgba(20,32,44,0.68) 100%)" }}
          />
        </>
      ) : (
        <div className="absolute inset-0 bg-[#0b1823]" />
      )}

      {/* Content */}
      <div className="relative max-w-6xl mx-auto">
        {crumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 text-sm text-gray-400 mb-4 flex-wrap" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3" />
                {c.href ? (
                  <Link href={c.href} className="hover:text-white transition-colors">{c.label}</Link>
                ) : (
                  <span className="text-gray-200">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">{heading}</h1>

        {subheading && (
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8">{subheading}</p>
        )}

        {showCTA && (
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#c9952a] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#a87820] transition-all duration-200 hover:scale-[1.02] w-fit"
            >
              {CTA_PRIMARY}
            </Link>
            <a
              href={`tel:${BUSINESS.phones.main.raw}`}
              className="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-[#0b1823] transition-all duration-200 w-fit"
            >
              <Phone className="w-4 h-4" />
              {BUSINESS.phones.main.number}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
