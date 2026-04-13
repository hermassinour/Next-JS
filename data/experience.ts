export type ExperienceEntry = {
  company: string;
  product: string;
  period: string;
  summary: string;
  highlights: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Aktisea",
    product: "Ma Visite Medicale",
    period: "Apr 2025 - Feb 2026",
    summary:
      "Worked on a healthcare workflow platform handling scheduling, reporting, and compliance-sensitive operational processes with Symfony backend ownership and admin-facing delivery.",
    highlights: ["Symfony backend", "Workflow automation", "Compliance logic"],
  },
  {
    company: "Lokafy",
    product: "Booking platform",
    period: "Mar 2021 - Mar 2025",
    summary:
      "Built full-stack booking and platform capabilities across Django, Flask, Vue.js, and React, with attention to API quality, scalability, and marketplace reliability.",
    highlights: ["Booking systems", "API integrations", "Performance and scale"],
  },
  {
    company: "Cyberme",
    product: "Internal platforms",
    period: "Dec 2021 - Jun 2022",
    summary:
      "Contributed to internal API-backed systems, backend automation, validation tooling, and deployment workflows with a maintainability-first mindset.",
    highlights: ["Internal tools", "BrowserStack integration", "Delivery practices"],
  },
];
