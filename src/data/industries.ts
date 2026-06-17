export interface Industry {
  slug: string;
  name: string;
  icon: string;
  description: string;
}

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "HeartPulse",
    description:
      "HIPAA-conscious, compliance-aware marketing for hospitals, clinics and individual practitioners that builds patient trust and fills appointment calendars.",
  },
  {
    slug: "education",
    name: "Education",
    icon: "GraduationCap",
    description:
      "Admission-cycle marketing for schools, colleges and ed-tech platforms, built around the seasonal search and ad patterns unique to education.",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: "Factory",
    description:
      "B2B lead generation for manufacturers and industrial suppliers, focused on long sales cycles, technical buyers and high-intent search terms.",
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: "Building2",
    description:
      "Project launch and resale marketing for developers, brokers and real estate platforms, optimized for high-value, location-specific lead capture.",
  },
  {
    slug: "local-businesses",
    name: "Local Businesses",
    icon: "Store",
    description:
      "Local SEO and reputation systems for restaurants, clinics, salons and service businesses competing for nearby customers every single day.",
  },
];
