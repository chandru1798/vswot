export interface PortfolioItem {
  slug: string;
  name: string;
  industry: string;
  services: string[];
  summary: string;
  metric: { label: string; value: string };
}

export const portfolioItems: PortfolioItem[] = [
  {
    slug: "meridian-hospitals",
    name: "Meridian Hospitals Group",
    industry: "Healthcare",
    services: ["SEO Services", "Website Development"],
    summary:
      "A complete website rebuild and SEO program for a multi-specialty hospital chain across six city locations.",
    metric: { label: "Organic traffic", value: "+212%" },
  },
  {
    slug: "bluepeak-industrial",
    name: "Bluepeak Industrial Supplies",
    industry: "Manufacturing",
    services: ["Google Ads Management", "SEO Services"],
    summary:
      "Lead generation overhaul for a B2B industrial parts supplier, including conversion tracking and campaign restructuring.",
    metric: { label: "Qualified RFQs", value: "3.4x" },
  },
  {
    slug: "crestwood-school",
    name: "Crestwood International School",
    industry: "Education",
    services: ["Google Ads Management", "Local SEO"],
    summary:
      "Full-funnel admission marketing campaign covering paid search, retargeting and local visibility for enquiry season.",
    metric: { label: "Admission enquiries", value: "+118%" },
  },
  {
    slug: "skyline-realty",
    name: "Skyline Realty Developers",
    industry: "Real Estate",
    services: ["Local SEO", "Website Development"],
    summary:
      "Project-specific landing pages and Local SEO architecture for a real estate developer running multiple simultaneous launches.",
    metric: { label: "Site visit requests", value: "+92%" },
  },
  {
    slug: "spice-trail-restaurants",
    name: "The Spice Trail Restaurant Group",
    industry: "Local Business",
    services: ["Local SEO", "Social Media Marketing"],
    summary:
      "Multi-location Google Business Profile management and social content strategy for a five-branch restaurant brand.",
    metric: { label: "Walk-ins from Google", value: "+76%" },
  },
  {
    slug: "northbridge-finserve",
    name: "Northbridge FinServe",
    industry: "Financial Services",
    services: ["GEO/AEO Optimization", "SEO Services"],
    summary:
      "Answer-first content restructuring and citation building program to improve visibility across AI search platforms.",
    metric: { label: "AI search citations", value: "+168%" },
  },
  {
    slug: "verde-organics",
    name: "Verde Organics",
    industry: "E-commerce",
    services: ["Website Development", "Google Ads Management"],
    summary:
      "New e-commerce storefront built for speed and conversion, paired with Shopping and Performance Max campaign management.",
    metric: { label: "Conversion rate", value: "+58%" },
  },
  {
    slug: "harborline-logistics",
    name: "Harborline Logistics",
    industry: "Manufacturing",
    services: ["SEO Services", "Technical SEO"],
    summary:
      "Technical SEO overhaul and content strategy for a logistics provider with a large, poorly indexed legacy site.",
    metric: { label: "Indexed pages", value: "+340%" },
  },
];
