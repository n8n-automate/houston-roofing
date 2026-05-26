export interface City {
  slug: string;
  name: string;
  state: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  context: string;
  mapQuery: string;
}

export const CITIES: City[] = [
  {
    slug: "pasadena-tx",
    name: "Pasadena",
    state: "TX",
    metaTitle: "Commercial Roofing Pasadena TX | Houston Area Contractor",
    metaDescription:
      "Commercial roofing services in Pasadena TX. Licensed contractor serving Pasadena warehouses, industrial facilities, and commercial properties. Free estimate.",
    description: "Commercial roofing services for Pasadena's industrial and commercial properties.",
    context:
      "Pasadena's industrial base — petrochemical facilities, distribution warehouses, and manufacturing plants along the Ship Channel corridor — demands roofing systems that perform under heavy industrial loads and Houston's coastal weather exposure. Houston Commercial Roofing and Coatings serves Pasadena commercial and industrial property owners with manufacturer-authorized roofing systems backed by extended warranties.",
    mapQuery: "Pasadena TX commercial district",
  },
  {
    slug: "pearland-tx",
    name: "Pearland",
    state: "TX",
    metaTitle: "Commercial Roofing Pearland TX | Houston Area Contractor",
    metaDescription:
      "Commercial roofing in Pearland TX. Offices, retail, and industrial facilities. Licensed contractor with 20+ years serving Greater Houston. Free estimate.",
    description: "Commercial roofing for Pearland's rapidly growing commercial and retail corridor.",
    context:
      "Pearland has seen significant commercial growth along Highway 288 and Beltway 8, with a mix of retail centers, medical offices, and light industrial facilities. Houston Commercial Roofing and Coatings provides commercial roofing services to Pearland property owners and facility managers, with our SW Houston location providing fast response times.",
    mapQuery: "Pearland TX commercial",
  },
  {
    slug: "sugar-land-tx",
    name: "Sugar Land",
    state: "TX",
    metaTitle: "Commercial Roofing Sugar Land TX | Houston Area Contractor",
    metaDescription:
      "Commercial roofing services in Sugar Land TX. Office parks, retail centers, and medical facilities. Manufacturer-authorized contractor. Free estimate.",
    description: "Commercial roofing for Sugar Land office parks, retail, and medical facilities.",
    context:
      "Sugar Land's commercial base includes major office campuses, retail centers along Highway 6 and the Fort Bend Toll Road, and a growing medical corridor. Houston Commercial Roofing and Coatings serves Sugar Land commercial property owners with TPO, roof coatings, and full commercial roofing systems — with our SW Houston location providing efficient response to Fort Bend County projects.",
    mapQuery: "Sugar Land TX commercial",
  },
  {
    slug: "the-woodlands-tx",
    name: "The Woodlands",
    state: "TX",
    metaTitle: "Commercial Roofing The Woodlands TX | Houston Area Contractor",
    metaDescription:
      "Commercial roofing in The Woodlands TX. Office, retail, and medical commercial properties. Licensed manufacturer-authorized contractor. Free estimate.",
    description: "Commercial roofing for The Woodlands' office, retail, and medical commercial developments.",
    context:
      "The Woodlands hosts one of Houston's largest concentrations of corporate office space, major retail developments, and a substantial medical center campus. Houston Commercial Roofing and Coatings serves The Woodlands commercial property managers and facility directors with manufacturer-authorized roofing systems and preventive maintenance programs suited to the area's mix of Class A office and retail properties.",
    mapQuery: "The Woodlands TX commercial",
  },
  {
    slug: "baytown-tx",
    name: "Baytown",
    state: "TX",
    metaTitle: "Commercial Roofing Baytown TX | Houston Area Contractor",
    metaDescription:
      "Commercial and industrial roofing in Baytown TX. Petrochemical, manufacturing, and commercial facilities. 20+ years experience. Free estimate.",
    description: "Commercial and industrial roofing for Baytown's petrochemical and manufacturing facilities.",
    context:
      "Baytown's economy centers on petrochemical refining and heavy industrial operations, with some of the largest industrial facilities in the Houston metro. Commercial and industrial roofing in Baytown demands systems engineered for chemical exposure, high winds from Galveston Bay weather patterns, and the thermal extremes of Gulf Coast summers. Houston Commercial Roofing and Coatings has extensive experience on industrial roofing projects in the Baytown area.",
    mapQuery: "Baytown TX industrial",
  },
  {
    slug: "conroe-tx",
    name: "Conroe",
    state: "TX",
    metaTitle: "Commercial Roofing Conroe TX | Houston Area Contractor",
    metaDescription:
      "Commercial roofing in Conroe TX. Offices, retail, industrial, and mixed-use commercial properties. Licensed contractor serving Montgomery County. Free estimate.",
    description: "Commercial roofing for Conroe and Montgomery County commercial growth.",
    context:
      "Conroe and the surrounding Montgomery County have experienced rapid commercial development, with new retail corridors, industrial parks, and office development along I-45 north of Houston. Houston Commercial Roofing and Coatings serves Conroe commercial property owners with the same manufacturer-authorized systems and service commitment that has built our reputation across Greater Houston.",
    mapQuery: "Conroe TX commercial",
  },
  {
    slug: "katy-tx",
    name: "Katy",
    state: "TX",
    metaTitle: "Commercial Roofing Katy TX | Houston Area Contractor",
    metaDescription:
      "Commercial roofing in Katy TX. Offices, retail, and warehouse facilities in Fort Bend and Harris County. Licensed contractor. Free estimate.",
    description: "Commercial roofing for Katy's growing retail, office, and warehouse developments.",
    context:
      "Katy's explosive growth has produced one of Houston's most active commercial real estate markets, with major retail centers, office parks, and distribution warehouses along I-10 and the Grand Parkway. Houston Commercial Roofing and Coatings serves Katy property managers and owners with commercial roofing systems designed for the demands of newer construction and Houston's coastal weather patterns.",
    mapQuery: "Katy TX commercial",
  },
  {
    slug: "league-city-tx",
    name: "League City",
    state: "TX",
    metaTitle: "Commercial Roofing League City TX | Houston Area Contractor",
    metaDescription:
      "Commercial roofing in League City TX. Clear Lake area commercial and industrial properties. Licensed contractor serving Galveston County. Free estimate.",
    description: "Commercial roofing for League City and the Clear Lake commercial corridor.",
    context:
      "League City and the Clear Lake area host aerospace-related commercial facilities, retail centers, and a mix of light industrial and professional office developments. The area's proximity to Galveston Bay means commercial roofs face heightened wind and rain exposure from Gulf weather events. Houston Commercial Roofing and Coatings brings 20+ years of Houston coastal weather roofing experience to League City commercial projects.",
    mapQuery: "League City TX commercial",
  },
];

export function getCityBySlug(slug: string): City | undefined {
  return CITIES.find((c) => c.slug === slug);
}
