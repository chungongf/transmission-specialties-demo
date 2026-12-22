export const SITE = {
  name: "Transmission Specialties & Auto Repair",
  shortName: "Transmission Specialties",
  addressLine: "1521 Dolgner Pl",
  cityStateZip: "Sanford, FL 32771",
  fullAddress: "1521 Dolgner Pl, Sanford, FL 32771",
  phoneDisplay: "(407) 321-0600",
  phoneTel: "+14073210600",
  email: "transmissionspecialties@gmail.com",
  mapsQuery: "1521 Dolgner Pl, Sanford, FL 32771",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=1521+Dolgner+Pl%2C+Sanford%2C+FL+32771",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=1521%20Dolgner%20Pl%2C%20Sanford%2C%20FL%2032771&z=16&output=embed",
  siteUrl: "https://chungongf.github.io/transmission-specialties-demo/",
  demoBanner:
    "Independent Website Demonstration Concept — Prepared for Transmission Specialties & Auto Repair (Sanford, FL) • Not an official or live business website",
  serviceArea: [
    "Sanford (32771 / 32773)",
    "Lake Mary",
    "Longwood",
    "Altamonte Springs",
    "Heathrow",
    "Seminole County, FL",
  ],
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/about/", label: "About" },
  { href: "/appointment/", label: "Appointment" },
  { href: "/contact/", label: "Contact" },
] as const;

export const SAMPLE_SERVICES = [
  {
    slug: "transmission-diagnostics",
    title: "Transmission Diagnostics",
    summary:
      "A careful first look at slipping, delayed engagement, unusual noises, warning lights, and fluid condition before any repair plan is discussed.",
    image: "/images/transmission-diagnostics.webp",
    imageAlt:
      "Placeholder showcase image of a technician using a diagnostic scan tool beside an open engine bay",
  },
  {
    slug: "transmission-repair",
    title: "Transmission Repair & Rebuilds",
    summary:
      "Automatic and manual transmission repair work, discussed only after a diagnostic check and a clear explanation of findings.",
    image: "/images/transmission-repair.webp",
    imageAlt:
      "Placeholder showcase image of a disassembled automatic transmission and related parts on a workbench",
  },
  {
    slug: "fluid-service",
    title: "Transmission Fluid & Filter Service",
    summary:
      "Fluid and filter maintenance for drivers who want the transmission inspected and serviced as part of routine care.",
    image: "/images/fluid-service.webp",
    imageAlt:
      "Placeholder showcase image of transmission fluid being poured through a funnel beside a replacement filter",
  },
  {
    slug: "general-auto-repair",
    title: "General Auto Repair & Maintenance",
    summary:
      "Everyday vehicle repair and maintenance support alongside transmission-focused work at the Sanford shop.",
    image: "/images/general-auto-repair.webp",
    imageAlt:
      "Placeholder showcase image of a technician inspecting a vehicle wheel and brake area in a workshop",
  },
] as const;

export const SERVICE_SECTIONS = [
  {
    id: "diagnostics",
    title: "Transmission Diagnostics & Inspection",
    image: "/images/transmission-diagnostics.webp",
    imageAlt:
      "Placeholder showcase image of diagnostic testing in an auto repair shop",
    body: "If the vehicle is slipping, hesitating, leaking, or showing a warning light, the first step is a diagnostic inspection. Findings are explained before any repair work is proposed.",
    points: [
      "Road-test and symptom review",
      "Visual inspection for leaks or damage",
      "Scan-tool checks when a warning light is present",
      "A plain-language summary of what was found",
    ],
  },
  {
    id: "repair-rebuilds",
    title: "Automatic & Manual Transmission Repair / Rebuilds",
    image: "/images/transmission-repair.webp",
    imageAlt:
      "Placeholder showcase image of transmission components laid out for repair",
    body: "Repair or rebuild recommendations depend on the inspection. This demonstration list does not promise a specific repair path, price, or outcome.",
    points: [
      "Automatic transmission repair discussion",
      "Manual transmission repair discussion",
      "Internal inspection when diagnostics point that way",
      "A repair plan reviewed with the driver before work begins",
    ],
  },
  {
    id: "fluid-filter",
    title: "Transmission Fluid & Filter Maintenance",
    image: "/images/fluid-service.webp",
    imageAlt:
      "Placeholder showcase image of transmission fluid and filter service",
    body: "Fluid condition and filter service are common maintenance items. The shop can confirm whether this service is appropriate for a specific vehicle.",
    points: [
      "Fluid condition check",
      "Filter service when applicable",
      "Leak inspection around the pan and cooler lines",
      "Maintenance timing confirmed with the owner",
    ],
  },
  {
    id: "check-engine",
    title: "Check Engine & General Auto Repair",
    image: "/images/general-auto-repair.webp",
    imageAlt:
      "Placeholder showcase image of general auto repair work in a workshop",
    body: "Transmission concerns sometimes appear alongside other drivability issues. General auto repair is listed here as a sample category to confirm with the shop.",
    points: [
      "Check-engine light inspection",
      "Drivability and no-start concerns",
      "Related mechanical repairs after diagnosis",
      "Clear communication before parts are ordered or installed",
    ],
  },
  {
    id: "brakes-maintenance",
    title: "Brakes & Routine Vehicle Maintenance",
    image: "/images/hero-auto-bay.webp",
    imageAlt:
      "Placeholder showcase image of a vehicle raised on a lift in a repair bay",
    body: "Routine maintenance items such as brake inspection are included as sample services. Availability should be confirmed directly with the shop.",
    points: [
      "Brake inspection and related repairs",
      "Routine maintenance checks",
      "Wear items reviewed during a shop visit",
      "Service recommendations explained before work starts",
    ],
  },
] as const;

export const WARNING_SIGNS = [
  {
    title: "Slipping gears",
    detail:
      "The engine revs rise while the vehicle does not accelerate as expected, or the transmission seems to lose grip between gears.",
  },
  {
    title: "Delayed engagement",
    detail:
      "There is a pause after shifting into Drive or Reverse before the vehicle begins to move.",
  },
  {
    title: "Fluid leaks",
    detail:
      "Red, brown, or dark fluid spots appear under the vehicle, especially after it has been parked.",
  },
  {
    title: "Dashboard warning lights",
    detail:
      "A check-engine light or transmission warning lamp stays on, flashes, or returns after being cleared.",
  },
] as const;

export const SAMPLE_HOURS = [
  { day: "Monday", hours: "8:00 AM – 5:00 PM" },
  { day: "Tuesday", hours: "8:00 AM – 5:00 PM" },
  { day: "Wednesday", hours: "8:00 AM – 5:00 PM" },
  { day: "Thursday", hours: "8:00 AM – 5:00 PM" },
  { day: "Friday", hours: "8:00 AM – 5:00 PM" },
  { day: "Saturday", hours: "Closed" },
  { day: "Sunday", hours: "Closed" },
] as const;

export const CONCERN_OPTIONS = [
  "Transmission Diagnostics",
  "Slipping or Shifting Issue",
  "Fluid Service",
  "General Auto Repair",
  "Other",
] as const;
