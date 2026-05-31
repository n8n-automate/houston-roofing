export const BUSINESS = {
  name: "Houston Commercial Roofing and Coatings",
  shortName: "HCRC",
  tagline: "Manufacturer-Authorized. Storm-Ready. Two Houston Locations Since 2004.",
  description:
    "Houston's manufacturer-authorized commercial roofing specialists. 20+ years serving Greater Houston with TPO, roof coatings, emergency repair, and full commercial roofing systems.",
  founded: 2004,
  email: "info@houstoncommercialroofingconstruction.com",
  website: "https://houstoncommercialroofingconstruction.com",

  phones: {
    main: { number: "(832) 904-3575", raw: "+18329043575", label: "Main Office" },
    emergency: { number: "(281) 532-9037", raw: "+12815329037", label: "Emergency / Field" },
  },

  locations: {
    primary: {
      label: "Primary Office — Houston Heights",
      address: "1404 Dart St",
      city: "Houston",
      state: "TX",
      zip: "77007",
      full: "1404 Dart St, Houston, TX 77007",
      mapUrl: "https://maps.google.com/?q=1404+Dart+St+Houston+TX+77007",
    },
    secondary: {
      label: "Field Operations — SW Houston",
      address: "12222 Bissonnet St",
      city: "Houston",
      state: "TX",
      zip: "77099",
      full: "12222 Bissonnet St, Houston, TX 77099",
      mapUrl: "https://maps.google.com/?q=12222+Bissonnet+St+Houston+TX+77099",
    },
  },

  hours: {
    weekdays: "Monday – Friday: 7:00 AM – 6:00 PM",
    emergency: "Emergency Roofing: 24 / 7",
    schemaHours: ["Mo-Fr 07:00-18:00"],
  },

  social: {
    facebook: "https://www.facebook.com/houstoncommercialroofing",
    instagram: "https://www.instagram.com/houstoncommercialroofing",
    linkedin: "https://www.linkedin.com/company/houston-commercial-roofing",
    youtube: "https://www.youtube.com/@houstoncommercialroofing",
  },

  certifications: [
    "Energy Star Certified",
    "Cool Roof Rating Council",
    "Licensed Roofing Contractor — Texas",
    "Fully Insured",
  ],

  manufacturers: [
    {
      name: "GAF",
      description: "Authorized installer for GAF commercial roofing and TPO membrane systems",
    },
    {
      name: "CertainTeed",
      description: "Authorized installer for CertainTeed commercial roofing systems",
    },
    {
      name: "Carlisle",
      description: "Authorized installer for Carlisle SynTec single-ply roofing systems",
    },
    {
      name: "Johns Manville",
      description: "Authorized installer for Johns Manville commercial roofing systems",
    },
  ],

  stats: [
    { value: "20+", label: "Years in Business", suffix: "" },
    { value: "4", label: "Manufacturer Authorizations", suffix: "" },
    { value: "20+", label: "Cities Served", suffix: "" },
    { value: "24/7", label: "Emergency Response", suffix: "" },
  ],

  serviceAreas: [
    "Atascocita", "Baytown", "Clear Lake", "Cleveland", "Conroe",
    "Cypress", "Galveston", "Humble", "Huntsville", "Katy",
    "Kingwood", "League City", "Missouri City", "Pasadena", "Pearland",
    "Spring", "Sugar Land", "Texas City", "The Woodlands", "Tomball",
  ],
} as const;

export const RESPONSE_PROMISE =
  "We respond to all estimate requests within 2 business hours during office hours. For urgent roof issues, call us directly.";

export const RISK_REVERSAL =
  "Free. No obligation. No sales pressure — just honest answers.";

export const CTA_PRIMARY = "Get My Free Estimate";
export const CTA_EMERGENCY = "Call for 24/7 Emergency Response";
