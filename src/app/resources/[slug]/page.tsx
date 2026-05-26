import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CTASection from "@/components/shared/CTASection";
import PageHero from "@/components/shared/PageHero";
import ScrollReveal from "@/components/shared/ScrollReveal";
import Link from "next/link";

interface ResourceContent {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  sections: { heading: string; body: string }[];
}

const RESOURCES: ResourceContent[] = [
  {
    slug: "commercial-roofing-cost-houston",
    title: "Commercial Roofing Cost Guide — Houston TX",
    metaTitle: "Commercial Roofing Cost Houston TX | 2024 Price Guide",
    metaDescription: "How much does commercial roofing cost in Houston TX? System-by-system pricing, cost factors, and what to watch for in contractor estimates.",
    sections: [
      {
        heading: "What Determines Commercial Roofing Cost in Houston?",
        body: "Commercial roofing cost in Houston is driven by four primary factors: system type (TPO, BUR, modified bitumen, metal, coating), square footage, roof complexity (number of penetrations, slope, existing system condition), and labor market conditions. Houston's competitive commercial roofing market keeps prices somewhat lower than coastal metros, but material costs have increased significantly since 2021.",
      },
      {
        heading: "Typical Cost Ranges by System Type",
        body: "TPO Roofing: $4.50–$8.00 per square foot installed, depending on mil thickness and warranty tier. Single-ply TPO is typically the most cost-effective new system for flat commercial roofs.\n\nRoof Coatings (Silicone, Elastomeric): $1.50–$4.00 per square foot — often the most cost-effective path when the existing substrate is sound.\n\nModified Bitumen: $4.00–$7.50 per square foot for a two-ply system.\n\nBuilt-Up Roofing (BUR): $5.00–$9.00 per square foot for a multi-ply system with gravel surfacing.\n\nMetal Roofing: $7.00–$20.00+ per square foot depending on panel type and coating.",
      },
      {
        heading: "What's Not Included in Per-Square-Foot Quotes",
        body: "Roof deck repair, structural penetration modifications, drain replacement, and code compliance work are typically quoted separately. Always ask any contractor for a written scope that explicitly states what's included and excluded. Vague square-foot-only quotes leave room for significant change orders.",
      },
      {
        heading: "Manufacturer Authorization and Its Impact on Cost",
        body: "Authorized installer status enables contractors to access manufacturer-subsidized NDL (No Dollar Limit) warranty programs. These warranties — covering both material and labor — can add significant value to a roofing investment. Non-authorized contractors can offer workmanship warranties only, which are worth as much as the contractor's business longevity.",
      },
      {
        heading: "Getting an Accurate Estimate",
        body: "The only way to get an accurate commercial roofing cost is an on-site inspection. Houston Commercial Roofing and Coatings provides free on-site assessments with written, itemized estimates — including system options at different price and warranty tiers. Call (832) 904-3575 or submit the estimate form to schedule.",
      },
    ],
  },
  {
    slug: "tpo-vs-epdm-vs-pvc-houston",
    title: "TPO vs EPDM vs PVC — Houston Climate Comparison",
    metaTitle: "TPO vs EPDM vs PVC Roofing Houston TX | System Comparison",
    metaDescription: "TPO vs EPDM vs PVC roofing for Houston commercial properties — performance, cost, warranty, and which system fits Houston's climate best.",
    sections: [
      {
        heading: "The Three Major Single-Ply Systems",
        body: "TPO (Thermoplastic Polyolefin), EPDM (Ethylene Propylene Diene Monomer), and PVC (Polyvinyl Chloride) are the three dominant single-ply roofing membranes for flat and low-slope commercial roofs. All three are viable in Houston, but they perform differently across the city's heat, UV exposure, rain volume, and hurricane season.",
      },
      {
        heading: "TPO in Houston — The Standard Choice",
        body: "TPO has become the most specified single-ply system in Houston for several reasons: its white reflective surface performs well in Houston's intense summer heat (reducing rooftop temps by 40–60°F vs. dark surfaces), heat-welded seams create a monolithic waterproof barrier stronger than adhesive alternatives, and its installed cost is typically lower than PVC for comparable coverage. Energy Star eligible TPO systems may qualify for CenterPoint Energy rebates. Most Houston commercial roofing projects under 50,000 sq ft default to TPO unless specific site conditions favor an alternative.",
      },
      {
        heading: "EPDM in Houston — Trade-offs to Consider",
        body: "EPDM is a rubber membrane with a long performance track record. Its primary limitation in Houston is color: standard EPDM is black, absorbing rather than reflecting solar energy — a meaningful penalty in a climate where rooftop temps regularly exceed 150°F. White or reflective EPDM is available but adds cost. EPDM seams are typically adhered rather than heat-welded, which some contractors and manufacturers consider a long-term seam integrity risk in Houston's thermal cycling environment.",
      },
      {
        heading: "PVC in Houston — Premium Option for Specific Applications",
        body: "PVC is the premium single-ply system — more expensive than TPO but offering superior chemical resistance and welded seams equivalent to TPO. PVC is the preferred choice for commercial kitchen exhausts, chemical manufacturing environments, and rooftops with heavy grease exposure. For standard Houston commercial office, retail, or warehouse applications, the price premium over TPO typically isn't justified unless specific chemical exposure is present.",
      },
      {
        heading: "Which System Is Right for Your Houston Building?",
        body: "For most Houston commercial flat roofs: TPO is the right answer. For buildings with chemical exposure or specific membrane performance requirements, PVC should be evaluated. For existing EPDM systems in good structural condition, a reflective coating applied over the existing membrane can restore performance without full replacement costs. Our team will walk through system options and their trade-offs during your free on-site estimate.",
      },
    ],
  },
  {
    slug: "storm-damage-insurance-guide",
    title: "Storm Damage & Insurance Claims for Houston Commercial Roofs",
    metaTitle: "Commercial Roof Storm Damage Insurance Guide | Houston TX",
    metaDescription: "What to do when a storm damages your Houston commercial roof — documentation, insurance claims, temporary repairs, and adjuster process.",
    sections: [
      {
        heading: "Houston's Storm Exposure — What You're Dealing With",
        body: "Greater Houston is the most hurricane-exposed major U.S. metro. The region averages 50+ inches of annual rainfall, regular hail events, and periodic direct hurricane and tropical storm landfalls. Commercial roofs face more annual weather stress in Houston than in almost any other U.S. market — and storm damage claims are correspondingly common.",
      },
      {
        heading: "Immediate Steps After Roof Storm Damage",
        body: "1. Safety first — do not access a damaged roof without proper equipment. 2. Document everything: photograph all interior water damage before cleanup. 3. Call a licensed roofing contractor for emergency tarping before filing a claim — many policies require reasonable mitigation of further damage. 4. Notify your insurance company to open a claim. 5. Do not begin permanent repairs before your adjuster inspects.",
      },
      {
        heading: "Working with Your Insurance Adjuster",
        body: "Your adjuster will inspect the roof to assess whether damage is storm-related (covered) versus wear and tear (typically not covered). Having your roofing contractor present during the adjuster's inspection is strongly recommended — an experienced contractor can point out damage indicators that adjusters may miss and can speak to what's required to restore the roof to pre-storm condition.",
      },
      {
        heading: "Documentation for Your Claim",
        body: "Houston Commercial Roofing and Coatings provides written damage assessments, itemized repair or replacement scopes, and photo documentation packages suitable for insurance claim submission. We work directly with adjusters and have experience documenting commercial roofing damage from Gulf Coast weather events.",
      },
      {
        heading: "Temporary vs. Permanent Repairs",
        body: "Emergency tarping and temporary waterproofing stabilize the building and prevent damage from compounding while your claim is processed. Document all temporary repair costs — these are typically reimbursable under commercial property policies as part of the mitigation obligation. Permanent repairs should wait until the claim is resolved and a scope of work is agreed upon.",
      },
    ],
  },
  {
    slug: "commercial-roof-maintenance-checklist",
    title: "Commercial Roof Maintenance Checklist for Houston Property Managers",
    metaTitle: "Commercial Roof Maintenance Checklist Houston TX | Property Manager Guide",
    metaDescription: "A practical roof maintenance checklist for Houston commercial property managers — seasonal inspections, documentation, and when to call a roofer.",
    sections: [
      {
        heading: "Why Maintenance Matters More in Houston",
        body: "Houston's climate is unusually hard on commercial roofing: 50+ inches of annual rain, prolonged summer heat that degrades membrane surfaces faster than cooler climates, and the added stress of storm season every year. Industry data shows that maintained commercial roofs last 30–50% longer than identical systems without documented maintenance. For a $150,000 roofing investment, that's meaningful capital extension.",
      },
      {
        heading: "Seasonal Inspection Checklist",
        body: "Spring (Before Storm Season): Clear all drains and scuppers. Check for winter-related thermal cracking at seams and flashings. Document any surface deterioration or blistering. Inspect all HVAC and penetration flashings.\n\nFall (After Storm Season): Full post-hurricane-season inspection. Check for impact damage from any storm events. Re-inspect all drains. Review any emergency repairs made during the season.",
      },
      {
        heading: "What to Document",
        body: "Effective roof maintenance includes written records: date of inspection, conditions observed, photos of any areas of concern, and work performed. This documentation supports insurance claims, capital planning, and warranty compliance. Many manufacturer warranties require documented maintenance to remain valid.",
      },
      {
        heading: "Signs That Require a Contractor Call",
        body: "Call a licensed roofing contractor when you observe: any active water intrusion into the building, visible membrane blistering or delamination larger than a palm, standing water 48+ hours after rain, flashing separation at walls or curbs, or any damage following a storm event. Early intervention on developing problems consistently costs less than emergency repairs.",
      },
      {
        heading: "Professional Maintenance Contracts",
        body: "Houston Commercial Roofing and Coatings offers annual maintenance contracts at two tiers — inspection-only and full-service preventive maintenance. Contract clients receive priority scheduling, emergency dispatch priority, and written condition reports suitable for capital planning. Contact us to discuss a maintenance program for your building or portfolio.",
      },
    ],
  },
];

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return RESOURCES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const resource = RESOURCES.find((r) => r.slug === slug);
  if (!resource) return {};
  return {
    title: resource.metaTitle,
    description: resource.metaDescription,
    alternates: { canonical: `/resources/${slug}` },
  };
}

export default async function ResourcePage({ params }: Props) {
  const { slug } = await params;
  const resource = RESOURCES.find((r) => r.slug === slug);
  if (!resource) notFound();

  return (
    <>
      <PageHero
        heading={resource.title}
        crumbs={[{ label: "Resources", href: "/resources" }, { label: resource.title }]}
        showCTA={false}
      />

      <section className="py-10 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-10">
            {resource.sections.map((section, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div>
                  <h2 className="text-2xl font-bold text-[#2c3e50] mb-4">{section.heading}</h2>
                  {section.body.split("\n\n").map((para, j) => (
                    <p key={j} className="text-gray-700 leading-relaxed mb-4">{para}</p>
                  ))}
                </div>
                {i < resource.sections.length - 1 && <div className="border-b border-gray-100 mt-8" />}
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-gray-100">
            <Link href="/resources" className="text-[#e8651b] font-semibold hover:underline">
              ← Back to all resources
            </Link>
          </div>
        </div>
      </section>

      <CTASection heading="Questions? Talk to Our Team." subheading="Free on-site estimate. We respond within 2 business hours." />
    </>
  );
}
