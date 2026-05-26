import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CITIES, getCityBySlug } from "@/lib/cities";
import { SERVICES } from "@/lib/services";
import { BUSINESS } from "@/lib/constants";
import CTASection from "@/components/shared/CTASection";
import PageHero from "@/components/shared/PageHero";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { ArrowRight, CheckCircle } from "lucide-react";

interface Props {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) return {};
  return {
    title: city.metaTitle,
    description: city.metaDescription,
    alternates: { canonical: `/service-areas/${slug}` },
  };
}

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) notFound();

  const citySchema = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: BUSINESS.name,
    description: `Commercial roofing services in ${city.name}, TX — manufacturer-authorized contractor serving ${city.name} commercial properties.`,
    telephone: BUSINESS.phones.main.raw,
    areaServed: { "@type": "City", name: city.name, addressRegion: "TX" },
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.locations.primary.address,
      addressLocality: BUSINESS.locations.primary.city,
      addressRegion: BUSINESS.locations.primary.state,
      postalCode: BUSINESS.locations.primary.zip,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(citySchema) }}
      />

      <PageHero
        heading={`Commercial Roofing Services in ${city.name}, TX`}
        subheading={`Manufacturer-authorized commercial roofing for ${city.name} commercial and industrial properties.`}
        crumbs={[{ label: "Service Areas", href: "/service-areas" }, { label: city.name }]}
      />

      <section className="py-10 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <ScrollReveal>
              <div className="section-divider mb-4" />
              <h2 className="text-2xl font-bold text-[#2c3e50] mb-4">
                Commercial Roofing in {city.name}, TX
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">{city.context}</p>
              <p className="text-gray-700 leading-relaxed mb-6">
                Houston Commercial Roofing and Coatings brings manufacturer authorization from Genflex, CertainTeed, Carlisle, and Johns Manville
                to every {city.name} project — enabling extended NDL system warranties unavailable from non-authorized contractors. Our two Houston
                locations provide efficient coverage across the metro, with fast response times for both scheduled and emergency roofing needs.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We serve office buildings, retail centers, warehouses, industrial facilities, medical offices, and all commercial property types
                in {city.name} and surrounding {city.state} communities. All projects include a free on-site assessment, written estimate with
                clear scope, and complete documentation at project completion.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="mt-10">
              <h2 className="text-2xl font-bold text-[#2c3e50] mb-4">Services Available in {city.name}</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {SERVICES.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`}>
                    <div className="flex items-center gap-2 p-3 bg-[#f8f9fa] rounded-lg border border-gray-100 hover:border-[#e8651b]/40 hover:shadow-sm transition-all text-sm font-medium text-gray-700 hover:text-[#2c3e50] group">
                      <ArrowRight className="w-4 h-4 text-[#e8651b] flex-shrink-0" />
                      {s.shortTitle}
                    </div>
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <div className="space-y-5">
            <div className="bg-[#2c3e50] text-white rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-4">Why HCRC for {city.name}?</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                {["4 Manufacturer Authorizations", "20+ Years Houston Experience", "Two Metro Locations", "24/7 Emergency Response", "Energy Star Certified", "Free On-Site Estimates"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#e8651b] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#f8f9fa] rounded-2xl p-6 border border-gray-200">
              <h3 className="font-bold text-[#2c3e50] mb-2">Serving All of Greater Houston</h3>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {CITIES.filter((c) => c.slug !== slug).map((c) => (
                  <Link key={c.slug} href={`/service-areas/${c.slug}`} className="text-xs bg-white border border-gray-200 rounded px-2 py-1 text-gray-600 hover:text-[#e8651b] hover:border-[#e8651b]/40 transition-colors">
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection heading={`Free Commercial Roofing Estimate in ${city.name}, TX`} />
    </>
  );
}
