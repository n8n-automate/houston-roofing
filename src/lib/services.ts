export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  longDescription: string;
  icon: string;
  image?: string;
  keywords: string[];
  features: string[];
  benefits: string[];
  faq: { question: string; answer: string }[];
}

export const SERVICES: Service[] = [
  {
    slug: "emergency-roof-repair",
    title: "Emergency Commercial Roof Repair",
    shortTitle: "Emergency Repair",
    image: "/emergency-repair.png",
    metaTitle: "Emergency Commercial Roof Repair Houston TX | 24/7 Response",
    metaDescription:
      "24/7 emergency commercial roof repair in Houston TX. Storm damage, active leaks, hurricane damage. Fast response across Greater Houston. Call (832) 904-3575.",
    description: "24/7 emergency response for commercial roof leaks, storm damage, and hurricane damage across Greater Houston.",
    longDescription: `Houston is the most hurricane-exposed major U.S. metro, averaging 50+ inches of annual rainfall and facing regular hail events and tropical weather systems. When a commercial roof fails — from a storm, a membrane breach, or a sudden leak — every hour of delay translates directly to property damage, inventory loss, and business interruption.

Houston Commercial Roofing and Coatings operates 24/7 emergency response for commercial properties across Greater Houston. We carry emergency tarping materials, membrane patch systems, and temporary waterproofing supplies on every service truck so we can stop active water intrusion within hours of your call.

Emergency commercial roof repair situations we handle include: active roof leaks during or after rain events, hurricane or tropical storm damage, hail damage causing membrane punctures, wind-lifted flashings or roof sections, ponding water from blocked drains, and HVAC penetration failures.

After stabilizing the roof, we provide a written damage assessment and repair scope. For insurance-covered damage, we work directly with your adjuster and can provide documentation to support your claim.`,
    icon: "AlertTriangle",
    keywords: [
      "emergency commercial roof repair Houston",
      "commercial roof leak Houston TX",
      "storm damage roof repair Houston",
      "emergency roofer Houston",
      "24/7 commercial roofing Houston",
    ],
    features: [
      "24/7 emergency dispatch — call anytime",
      "Emergency tarping and temporary waterproofing",
      "Storm and hurricane damage repair",
      "Written damage assessment for insurance claims",
      "Adjuster coordination and documentation support",
    ],
    benefits: [
      "Stop active water intrusion fast — protect inventory, equipment, and building structure",
      "One call handles emergency stabilization and long-term repair planning",
      "Insurance claim documentation from licensed, experienced contractor",
      "Houston-based crew — no out-of-state storm chasers",
    ],
    faq: [
      {
        question: "How quickly can you respond to a commercial roofing emergency?",
        answer: "We target same-day response for active leaks and storm damage across Greater Houston. Call (832) 904-3575 — our emergency line is answered 24/7.",
      },
      {
        question: "Do you assist with insurance claims for storm damage?",
        answer: "Yes. We provide written damage assessments, photo documentation, and can work directly with your insurance adjuster to support your claim. We have experience with commercial property claims from hurricane and hail events.",
      },
      {
        question: "What constitutes a commercial roofing emergency?",
        answer: "Active water intrusion into the building, visible structural damage to the roof deck, large sections of membrane lifted or displaced, blocked or damaged drainage causing ponding, or any damage following a storm event that could worsen with subsequent rain.",
      },
    ],
  },
  {
    slug: "tpo-roofing",
    title: "TPO Roofing",
    shortTitle: "TPO Roofing",
    image: "/tpo-roofing.png",
    metaTitle: "TPO Roofing Houston TX | Commercial Flat Roof Installation",
    metaDescription:
      "TPO roofing installation and repair for commercial flat roofs in Houston TX. Energy-reflective, manufacturer-authorized. Free estimate from HCRC.",
    description: "Energy-reflective TPO single-ply roofing for commercial flat and low-slope roofs across Houston.",
    longDescription: `TPO (Thermoplastic Polyolefin) has become the most widely specified commercial flat roofing system in the U.S. for good reason — it combines energy-reflective properties, weldable seams, and a competitive installed cost that makes it the preferred choice for a broad range of commercial applications.

In Houston's climate, TPO's white membrane surface is especially valuable. By reflecting solar radiation rather than absorbing it, a properly installed TPO roof reduces rooftop temperatures by 40–60°F compared to dark-surface systems. That directly reduces HVAC load, lowering energy costs for the life of the roof.

Houston Commercial Roofing and Coatings is authorized by Genflex and Carlisle for TPO installation — two of the most respected names in single-ply roofing. Our authorization enables us to offer extended manufacturer warranties, including 15- and 20-year NDL (No Dollar Limit) warranties that cover both material and labor.

TPO is suitable for: office buildings, retail centers, distribution warehouses, schools, churches, medical facilities, and any commercial structure with a flat or low-slope roof.`,
    icon: "Layers",
    keywords: ["TPO roofing Houston", "TPO flat roof Houston TX", "commercial TPO installation Houston"],
    features: [
      "Genflex and Carlisle authorized TPO installation",
      "Heat-welded seams — stronger than adhesive alternatives",
      "Energy Star reflective membrane surface",
      "Available in 45, 60, and 80 mil thicknesses",
      "NDL manufacturer warranties up to 20 years",
    ],
    benefits: [
      "Reduces rooftop temperatures 40–60°F — lower HVAC costs",
      "Welded seams create a monolithic membrane with fewer leak points",
      "Energy Star eligibility for potential utility rebates",
      "Lower installed cost than EPDM or PVC for most applications",
    ],
    faq: [
      {
        question: "How long does a TPO roof last in Houston?",
        answer: "A properly installed TPO roof in Houston typically performs 20–30 years with routine maintenance. Manufacturer warranties of 15–20 years are available through authorized installers like HCRC.",
      },
      {
        question: "Is TPO suitable for Houston's heat and hurricane exposure?",
        answer: "Yes. TPO is one of the top-performing systems in hot, humid, hurricane-prone climates. Its reflective surface handles solar heat better than dark-surface systems, and properly welded seams maintain integrity under wind events.",
      },
    ],
  },
  {
    slug: "roof-coatings",
    title: "Commercial Roof Coatings",
    shortTitle: "Roof Coatings",
    image: "/roof-coatings.png",
    metaTitle: "Commercial Roof Coatings Houston TX | Energy Star Certified",
    metaDescription:
      "Energy Star certified commercial roof coatings in Houston TX. Silicone, elastomeric, and acrylic systems. Extend roof life, cut HVAC costs, utility rebate eligible.",
    description: "Energy Star certified roof coatings that extend roof life, reduce energy costs, and may qualify for CenterPoint utility rebates.",
    longDescription: `A commercial roof coating is one of the highest-ROI investments a building owner can make. Rather than tearing off an aging but structurally sound roof, a properly applied coating system restores waterproofing, adds UV protection, and can extend roof life by 10–15 years — at a fraction of the cost of full replacement.

In Houston's climate, the energy savings argument for reflective roof coatings is particularly compelling. Houston commercial buildings lose thousands of dollars annually to cooling inefficiency from heat-absorbing dark roofs. An Energy Star certified coating system reflects up to 85% of solar energy, reducing rooftop temperatures by 50–60°F. That translates to lower HVAC loads, reduced energy costs, and potential utility rebate eligibility through CenterPoint Energy.

Houston Commercial Roofing and Coatings installs silicone, elastomeric, and acrylic coating systems on TPO, modified bitumen, built-up roofs, metal roofs, and spray polyurethane foam (SPF) substrates. We are Energy Star and Cool Roof Rating Council certified — qualifications that allow building owners to access utility incentives and document energy performance improvements for asset reporting.`,
    icon: "Droplets",
    keywords: [
      "commercial roof coatings Houston",
      "roof coating Houston TX",
      "energy star roof coating Houston",
      "silicone roof coating Houston",
      "cool roof Houston",
    ],
    features: [
      "Energy Star and Cool Roof Rating Council certified",
      "Silicone, elastomeric, and acrylic systems",
      "Compatible with TPO, BUR, modified bitumen, and metal substrates",
      "Extends existing roof life 10–15 years",
      "CenterPoint Energy rebate eligible",
    ],
    benefits: [
      "Reflects up to 85% of solar energy — rooftop temps drop 50–60°F",
      "Reduced HVAC costs — real dollar savings each month",
      "Extends roof life without full tear-off cost",
      "Potential CenterPoint utility rebate",
      "Improves asset value documentation for commercial property owners",
    ],
    faq: [
      {
        question: "How much can a roof coating save on energy costs?",
        answer: "Houston commercial buildings with Energy Star certified reflective coatings typically see 10–25% reductions in cooling energy costs. The exact savings depend on building size, HVAC system, and existing roof surface. We can provide a no-cost energy savings estimate alongside your roofing quote.",
      },
      {
        question: "Does CenterPoint Energy offer rebates for cool roofs in Houston?",
        answer: "CenterPoint Energy has offered rebates for energy-efficient building improvements including cool roofing in their service territory. We recommend verifying current program availability when requesting your estimate — programs change seasonally.",
      },
    ],
  },
  {
    slug: "roof-repair",
    title: "Commercial Roof Repair",
    shortTitle: "Roof Repair",
    image: "/roof-repairs.png",
    metaTitle: "Commercial Roof Repair Houston TX | Emergency & Scheduled",
    metaDescription:
      "Commercial roof repair in Houston TX — emergency and scheduled. Leaks, membrane damage, flashing, drainage. Licensed contractor, fast response.",
    description: "Scheduled and emergency roof repair for commercial properties across Greater Houston.",
    longDescription: `Not every commercial roofing problem requires full replacement. Roof repair — done correctly, with the right materials and a proper root-cause diagnosis — can add years to a roof's functional life and protect the building envelope at a fraction of replacement cost.

Houston Commercial Roofing and Coatings performs repair work on all commercial roofing system types: TPO, EPDM, modified bitumen, built-up roofing, metal roofs, and coated systems. Our diagnosis process starts with identifying the actual failure point, not just the visible symptom — water entry points are frequently displaced from the visible leak location, and surface-only patches that miss the root cause are a common source of callback problems.

Common commercial roof repairs we perform: membrane punctures and tears, flashing failures at walls, curbs, and penetrations, seam separations on single-ply systems, ponding water caused by blocked or deteriorated drains, blister and delamination repair on BUR systems, and skylight or HVAC curb perimeter failures.`,
    icon: "Wrench",
    keywords: ["commercial roof repair Houston", "roof repair Houston TX", "commercial roofing repair Houston"],
    features: [
      "Root-cause diagnosis before any repair work begins",
      "All commercial system types: TPO, BUR, mod bit, metal, coatings",
      "Flashing, membrane, drain, and penetration repair",
      "Emergency and scheduled repair service",
      "Written repair scope and warranty on completed work",
    ],
    benefits: [
      "Correct diagnosis prevents repeat callbacks",
      "Extend roof life without full replacement cost",
      "Fast response — two Houston locations",
      "Written warranty on repair workmanship",
    ],
    faq: [
      {
        question: "How do I know if my roof needs repair or full replacement?",
        answer: "We assess structural integrity of the deck, extent of membrane degradation, drainage performance, and remaining useful life of the system. A repair makes sense when the deck is sound, damage is localized, and the system has meaningful life remaining. We provide an honest assessment with both options scoped.",
      },
    ],
  },
  {
    slug: "commercial-roof-replacement",
    title: "Commercial Roof Replacement",
    shortTitle: "Roof Replacement",
    image: "/roof-replacement.png",
    metaTitle: "Commercial Roof Replacement Houston TX | Full System Installation",
    metaDescription:
      "Complete commercial roof replacement in Houston TX. Tear-off and reroof for all system types. Manufacturer-authorized, 20+ years experience. Free estimate.",
    description: "Complete commercial roof replacement — tear-off, deck repair, and new system installation across Greater Houston.",
    longDescription: `When a commercial roof has reached the end of its serviceable life — or when damage is too extensive for cost-effective repair — full replacement is the right answer. A properly installed new roof system on a sound deck will perform 20–30 years with routine maintenance, protecting the building envelope and reducing long-term maintenance costs significantly.

Houston Commercial Roofing and Coatings manages full commercial roof replacement projects from initial assessment through final inspection. Our process: thorough existing-system assessment, core cuts to verify deck condition, written scope with system options and pricing, scheduled installation that minimizes business disruption, and final documentation package including manufacturer warranty registration.

We replace all commercial roofing system types and install Genflex, CertainTeed, Carlisle, and Johns Manville systems — manufacturer authorizations that enable extended NDL warranties unavailable through non-authorized contractors.`,
    icon: "RefreshCw",
    keywords: ["commercial roof replacement Houston", "commercial reroof Houston TX", "commercial roof replacement contractor Houston"],
    features: [
      "Full assessment before scope is written — no surprises",
      "Tear-off, deck repair, and new system installation",
      "All system types: TPO, BUR, modified bitumen, metal, coatings",
      "Manufacturer-authorized installation for extended NDL warranties",
      "Minimal business disruption scheduling",
    ],
    benefits: [
      "20–30 year system life with proper installation",
      "Extended manufacturer warranty unavailable from non-authorized contractors",
      "Eliminate recurring repair costs on a failing system",
      "Energy Star certified options lower long-term operating costs",
    ],
    faq: [
      {
        question: "How long does a commercial roof replacement take?",
        answer: "Most commercial roof replacements take 5–15 business days depending on square footage, system type, and deck condition. We provide a detailed schedule in your written estimate and coordinate to minimize access disruption.",
      },
    ],
  },
  {
    slug: "metal-roofing",
    title: "Metal Roofing",
    shortTitle: "Metal Roofing",
    image: "/metal-roofing.png",
    metaTitle: "Commercial Metal Roofing Houston TX | Installation & Coating",
    metaDescription:
      "Commercial metal roofing installation, repair, and coating in Houston TX. Standing seam, corrugated, and metal panel systems. Free estimate.",
    description: "Metal roofing installation, repair, and restoration coating for commercial and industrial buildings across Houston.",
    longDescription: `Metal roofing systems — standing seam, corrugated panels, R-panel, and structural metal systems — are among the most durable commercial roofing options available, with lifespans of 40–70 years on properly maintained systems.

Houston Commercial Roofing and Coatings installs, repairs, and restores commercial metal roofing systems. For aging metal roofs with surface rust or coating failure, our metal roof coating systems can restore waterproofing and add reflective properties without tear-off — significantly extending system life at a fraction of replacement cost.`,
    icon: "Building",
    keywords: ["metal roofing Houston", "commercial metal roof Houston TX", "metal roof coating Houston"],
    features: [
      "Standing seam, corrugated, and structural metal panel installation",
      "Metal roof repair: seam resealing, fastener replacement, panel repair",
      "Metal roof coatings for rust remediation and restoration",
      "Energy-reflective coating options",
    ],
    benefits: [
      "40–70 year system life with proper maintenance",
      "Coating restoration extends life without tear-off",
      "Superior wind resistance for Houston hurricane exposure",
    ],
    faq: [
      {
        question: "Can you coat an existing metal roof instead of replacing it?",
        answer: "Yes, in many cases. If the metal substrate is structurally sound and free of significant corrosion, a metal roof coating system can restore waterproofing and reflective properties for 10–15 additional years at 25–40% of replacement cost.",
      },
    ],
  },
  {
    slug: "built-up-roofing",
    title: "Built-Up Roofing (BUR)",
    shortTitle: "Built-Up Roofing",
    metaTitle: "Hot Tar & Built-Up Roofing Houston TX | BUR Systems",
    metaDescription:
      "Built-up roofing (BUR) installation and repair in Houston TX. Hot tar, gravel, and multi-ply systems for commercial flat roofs. Licensed contractor.",
    description: "Traditional hot tar and built-up roofing (BUR) installation and repair for commercial flat roofs in Greater Houston.",
    longDescription: `Built-up roofing (BUR) — sometimes called hot tar or multi-ply roofing — is one of the most proven commercial flat roofing systems in use, with a performance history spanning over 100 years. A BUR system consists of alternating layers of bitumen (asphalt or coal tar) and reinforcing felts, topped with a protective surfacing of gravel, mineral cap sheet, or coatings.

BUR systems are well-suited to Houston's climate: they provide excellent resistance to ponding water, strong puncture resistance, and proven long-term performance in hot, humid conditions. For high-traffic roofs or roofs with significant mechanical equipment, BUR's multi-ply redundancy makes it a reliable choice.

Houston Commercial Roofing and Coatings has extensive experience with BUR installation, repair, and maintenance. Our crews are trained in hot-applied systems and we carry the proper equipment for safe, code-compliant BUR work.`,
    icon: "Layers",
    keywords: ["built-up roofing Houston", "BUR roofing Houston TX", "hot tar roofing Houston", "gravel roof Houston"],
    features: [
      "Hot-applied BUR installation on flat and low-slope commercial roofs",
      "Multi-ply systems for maximum redundancy",
      "Gravel, mineral cap sheet, and coating surfacing options",
      "BUR repair: blister, delamination, and flood coat restoration",
    ],
    benefits: [
      "Proven 100+ year track record",
      "Multi-ply redundancy — one membrane failure doesn't mean a leak",
      "Excellent resistance to ponding water",
      "Strong performance in Houston heat and humidity",
    ],
    faq: [],
  },
  {
    slug: "modified-bitumen",
    title: "Modified Bitumen Roofing",
    shortTitle: "Modified Bitumen",
    metaTitle: "Modified Bitumen Roofing Houston TX | Commercial Flat Roof",
    metaDescription:
      "Modified bitumen roofing installation and repair for commercial flat roofs in Houston TX. Torch-applied and self-adhered systems. Free estimate.",
    description: "Torch-applied and self-adhered modified bitumen roofing for commercial flat and low-slope roofs across Houston.",
    longDescription: `Modified bitumen (mod bit) roofing combines the proven waterproofing properties of traditional BUR with polymer modifiers that improve flexibility, temperature performance, and durability. The result is a two-ply or three-ply roofing system that performs exceptionally well in Houston's range of conditions — from summer heat above 100°F to the thermal cycling of winter cold fronts.

Modified bitumen systems are available in SBS (styrene-butadiene-styrene) and APP (atactic polypropylene) formulations, applied by torch, hot mopping, cold adhesive, or self-adhesion depending on the project requirements and site conditions.

Houston Commercial Roofing and Coatings installs modified bitumen systems on commercial buildings of all types and sizes. We perform repair work on existing mod bit systems including seam re-sealing, surface repair, flashing replacement, and full section replacement.`,
    icon: "Layers",
    keywords: ["modified bitumen roofing Houston", "mod bit roofing Houston TX", "torch down roofing Houston"],
    features: [
      "SBS and APP modified bitumen system installation",
      "Torch-applied, hot-mopped, and self-adhered options",
      "Two-ply and three-ply system configurations",
      "Granulated and smooth surface options",
    ],
    benefits: [
      "Superior flexibility — resists cracking in temperature extremes",
      "Excellent waterproofing performance in Houston rain and hurricane events",
      "Multiple application methods for different site conditions",
    ],
    faq: [],
  },
  {
    slug: "maintenance-contracts",
    title: "Commercial Roof Maintenance Plans",
    shortTitle: "Maintenance Contracts",
    image: "/maintenance-plans.png",
    metaTitle: "Commercial Roof Maintenance Plans Houston TX | Preventive Contracts",
    metaDescription:
      "Commercial roof maintenance contracts in Houston TX. Annual inspection and preventive maintenance programs that extend roof life and prevent costly emergency repairs.",
    description: "Annual inspection and preventive maintenance plans that extend roof life, prevent emergencies, and provide predictable roof management costs.",
    longDescription: `The most expensive commercial roofing event is the one that could have been prevented. Industry data consistently shows that roofs with documented annual maintenance programs last 30–50% longer than identical systems without maintenance — and generate far fewer emergency repair costs over their lifetime.

Houston Commercial Roofing and Coatings offers two tiers of preventive maintenance coverage designed for commercial property owners and facility managers who want to manage roofing as a planned expense rather than a surprise.

**Inspection-Only Plan ($500–$1,500/year depending on roof size)**
— Annual roof inspection with written condition report
— Drainage performance check and drain clearing
— Flashing and penetration assessment
— Priority scheduling for repair services

**Full-Service Preventive Maintenance Plan ($2,000–$5,000/year)**
— Everything in the Inspection-Only Plan
— Minor repairs included (seam re-sealing, flashing touch-up, sealant replacement)
— Bi-annual inspection schedule
— Emergency response priority — same-day dispatch for contract clients
— Annual condition report suitable for capital planning and insurance documentation

For property managers overseeing multiple buildings, we offer portfolio pricing. A portfolio of maintained roofs dramatically reduces unplanned capital expenditures and simplifies vendor management.`,
    icon: "ClipboardCheck",
    keywords: [
      "commercial roof maintenance Houston",
      "roof maintenance contract Houston TX",
      "preventive roof maintenance Houston",
      "commercial roofing maintenance plan",
    ],
    features: [
      "Two service tiers: Inspection-Only and Full-Service",
      "Annual written condition reports for capital planning",
      "Emergency response priority for contract clients",
      "Portfolio pricing for multi-building property managers",
      "Insurance documentation support",
    ],
    benefits: [
      "Roofs with maintenance programs last 30–50% longer",
      "Convert roof management from surprise expense to planned cost",
      "Priority emergency dispatch — no waiting during storm season",
      "Portfolio management reduces vendor coordination overhead",
    ],
    faq: [
      {
        question: "What does a commercial roof maintenance contract include?",
        answer: "At minimum, our contracts include an annual roof inspection with written condition report, drainage assessment, and flashing and penetration review. Our Full-Service plan adds included minor repairs, bi-annual inspections, and emergency response priority.",
      },
      {
        question: "Do you offer maintenance contracts for multiple buildings?",
        answer: "Yes. We offer portfolio pricing for property managers and owners with multiple buildings. Contact us with your building inventory for a portfolio maintenance quote.",
      },
    ],
  },
  {
    slug: "industrial-roofing",
    title: "Industrial Roofing",
    shortTitle: "Industrial Roofing",
    image: "/industrial-roofing.png",
    metaTitle: "Industrial Roofing Houston TX | Warehouse & Manufacturing Facilities",
    metaDescription:
      "Industrial roofing for warehouses, manufacturing, and distribution facilities in Houston TX. Large-scale commercial roofing contractor with manufacturer authorization.",
    description: "Large-scale roofing for warehouses, manufacturing plants, distribution centers, and industrial facilities across Greater Houston.",
    longDescription: `Industrial roofing projects — warehouses, manufacturing plants, distribution centers, cold storage facilities, and industrial campuses — present unique challenges that require a contractor with the crew size, equipment, and project management experience to handle large-scale commercial work safely and efficiently.

Houston Commercial Roofing and Coatings has 20+ years of experience on industrial roofing projects across Greater Houston's industrial corridors — from the Port of Houston area to the Energy Corridor, from Sugar Land to Baytown. Our manufacturer authorization from Genflex, CertainTeed, Carlisle, and Johns Manville enables us to install systems with the extended NDL warranties that industrial property owners and their insurers expect.

We handle industrial facilities from 10,000 sq ft to 500,000+ sq ft. Our project management approach includes pre-construction planning to minimize production disruption, safety planning for occupied facilities, phased installation scheduling, and complete documentation for property records and insurance.`,
    icon: "Factory",
    keywords: ["industrial roofing Houston", "warehouse roofing Houston TX", "industrial roofing contractor Houston"],
    features: [
      "Large-scale commercial and industrial project experience",
      "All system types for industrial applications",
      "Safety planning for occupied and active facilities",
      "Phased installation to minimize production disruption",
      "Full documentation for insurance and capital records",
    ],
    benefits: [
      "Manufacturer-authorized systems with extended NDL warranties",
      "20+ years of Houston industrial roofing experience",
      "Project management capability for complex, large-scale work",
    ],
    faq: [],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
