import type { Metadata } from "next";
import Link from "next/link";
import { CITIES } from "@/lib/cities";
import { BUSINESS } from "@/lib/constants";
import CTASection from "@/components/shared/CTASection";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { MapPin, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Commercial Roofing Service Areas | Greater Houston TX",
  description:
    "Houston Commercial Roofing serves 20+ cities across Greater Houston. Licensed commercial roofing contractor covering Pasadena, Pearland, Sugar Land, The Woodlands, Baytown, Conroe, Katy, and more.",
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasPage() {
  return (
    <>
      <section className="bg-[#0b1823] text-white py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <nav className="text-sm text-gray-400 mb-4">
            <span>Home</span> <span className="mx-2">›</span> <span className="text-gray-200">Service Areas</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Commercial Roofing Across Greater Houston
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Two Houston locations give us fast response coverage across the full metro — from The Woodlands to Galveston Bay, from Katy to Baytown.
          </p>
        </div>
      </section>

      <section className="py-10 px-4 bg-[#f5f3ee]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {CITIES.map((city, i) => (
              <ScrollReveal key={city.slug} delay={i * 0.07}>
                <Link href={`/service-areas/${city.slug}`}>
                  <div className="bg-white rounded-xl p-5 border border-gray-100 hover:border-[#c9952a]/40 hover:shadow-md transition-all duration-200 group cursor-pointer">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-[#c9952a]" />
                      <h2 className="font-bold text-[#0b1823] group-hover:text-[#c9952a] transition-colors">
                        {city.name}, TX
                      </h2>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{city.description}</p>
                    <div className="flex items-center gap-1 text-[#c9952a] text-sm font-semibold">
                      View page <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {/* Full service area list */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-[#0b1823] mb-4">All Service Areas</h2>
            <p className="text-gray-600 mb-6">
              We serve all of Greater Houston including the following communities:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {BUSINESS.serviceAreas.map((area) => (
                <div key={area} className="flex items-center gap-2 text-sm text-gray-700">
                  <MapPin className="w-3.5 h-3.5 text-[#c9952a] flex-shrink-0" />
                  {area}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection heading="Serving Your Area — Get a Free Estimate" />
    </>
  );
}

