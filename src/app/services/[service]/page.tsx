import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle, ArrowRight } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/lib/services";
import { BUSINESS } from "@/lib/constants";
import CTASection from "@/components/shared/CTASection";
import FAQAccordion from "@/components/shared/FAQAccordion";
import PageHero from "@/components/shared/PageHero";
import ScrollReveal from "@/components/shared/ScrollReveal";
import FAQSchema from "@/components/schema/FAQSchema";
import EstimateForm from "@/components/shared/EstimateForm";
import Link from "next/link";

interface Props {
  params: Promise<{ service: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "RoofingContractor",
      name: BUSINESS.name,
      telephone: BUSINESS.phones.main.raw,
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.locations.primary.address,
        addressLocality: BUSINESS.locations.primary.city,
        addressRegion: BUSINESS.locations.primary.state,
        postalCode: BUSINESS.locations.primary.zip,
      },
    },
    areaServed: { "@type": "City", name: "Houston", addressRegion: "TX" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {service.faq.length > 0 && <FAQSchema items={service.faq} />}

      <PageHero
        heading={service.title}
        subheading={service.description}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.shortTitle }]}
        image={service.image}
      />

      <section className="py-10 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-12">
          {/* Main content */}
          <div className="lg:col-span-2">
            <ScrollReveal>
              <div className="prose prose-gray max-w-none">
                {service.longDescription.split("\n\n").map((para, i) => (
                  para.startsWith("**") ? (
                    <h3 key={i} className="text-xl font-bold text-[#2c3e50] mt-6 mb-3">
                      {para.replace(/\*\*/g, "")}
                    </h3>
                  ) : (
                    <p key={i} className="text-gray-700 leading-relaxed mb-4">{para}</p>
                  )
                ))}
              </div>
            </ScrollReveal>

            {service.features.length > 0 && (
              <ScrollReveal delay={0.1} className="mt-10">
                <h2 className="text-2xl font-bold text-[#2c3e50] mb-4">What&apos;s Included</h2>
                <ul className="space-y-3">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-[#2d7d46] mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feat}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            )}

            {service.benefits.length > 0 && (
              <ScrollReveal delay={0.15} className="mt-10">
                <h2 className="text-2xl font-bold text-[#2c3e50] mb-4">Benefits for Your Property</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.benefits.map((benefit) => (
                    <div key={benefit} className="bg-[#f8f9fa] rounded-lg p-4 border border-gray-100">
                      <p className="text-sm text-gray-700">{benefit}</p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            )}

            {service.faq.length > 0 && (
              <ScrollReveal delay={0.2} className="mt-12">
                <h2 className="text-2xl font-bold text-[#2c3e50] mb-6">Common Questions</h2>
                <FAQAccordion items={service.faq} />
              </ScrollReveal>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-[#f8f9fa] rounded-2xl p-6 border border-gray-200 sticky top-24">
              <h3 className="font-bold text-[#2c3e50] text-lg mb-4">Get a Free Estimate</h3>
              <EstimateForm preselect={service.title} compact />
            </div>

            <div className="bg-[#2c3e50] text-white rounded-2xl p-6">
              <h3 className="font-bold mb-3">Other Services</h3>
              <ul className="space-y-2">
                {SERVICES.filter((s) => s.slug !== service.slug).slice(0, 6).map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      <ArrowRight className="w-3 h-3 text-[#e8651b]" />
                      {s.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        heading={`Ready to Get Started with ${service.shortTitle}?`}
        subheading="Free on-site assessment. Written estimate. We respond within 2 business hours."
      />
    </>
  );
}
