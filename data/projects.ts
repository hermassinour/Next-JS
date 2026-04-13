export type ProjectEntry = {
  slug: string;
  name: string;
  year: string;
  category: string;
  description: string;
  summary: string;
  contributions: string[];
  impact: string[];
  stack: string[];
  context: string;
  problem: string;
  constraints: string[];
  approach: string[];
  implementation: string[];
  uxThinking: string[];
  metrics: string[];
  architecturePreview: string[];
  stackGroups: string[];
  visualStorySupport: string[];
};

export const projects: ProjectEntry[] = [
  {
    slug: "aktisea",
    name: "Aktisea",
    year: "2025-2026",
    category: "Healthcare workflow platform",
    description:
      "Healthcare workflow platform where compliance-heavy operations, admin visibility, and backend reliability all had to work as one product system.",
    summary:
      "Owned Symfony backend workflows and operational UX decisions for a compliance-sensitive healthcare platform where scheduling, reporting, and document handling needed to remain stable in production.",
    contributions: [
      "Owned backend flows for scheduling, reporting, and compliance-sensitive process handling.",
      "Automated email-driven document workflows with PDF processing and notification orchestration.",
      "Improved admin tooling so operational teams could read system state without digging through backend complexity.",
      "Contributed architecture feedback, code review practices, and mentoring support inside the team.",
    ],
    impact: [
      "Reduced manual coordination across reporting and document workflows.",
      "Improved reliability in a compliance-sensitive operational environment.",
      "Made backend logic easier to maintain by clarifying service ownership and domain boundaries.",
    ],
    stack: ["Symfony", "PHP", "Twig", "JavaScript", "Cloud services", "Async processing", "Production monitoring"],
    context:
      "Aktisea operated a healthcare workflow platform used to coordinate employee medical visits, reporting, and administrative follow-up in an environment where process errors carried operational and compliance risk.",
    problem:
      "The product needed to support multi-step operational workflows with strict business rules, while keeping the admin experience clear enough for day-to-day execution and recovery.",
    constraints: [
      "Compliance-sensitive workflows could not tolerate inconsistent rule handling.",
      "Document processing and email-driven actions introduced long-running, failure-prone flows.",
      "Operational teams needed state visibility without relying on engineering to interpret the system.",
    ],
    approach: [
      "Kept business rules concentrated in backend services so workflow behavior remained explicit and testable.",
      "Separated synchronous user actions from asynchronous processing where document handling or integrations introduced risk.",
      "Treated admin UX as an operational product surface, not a secondary interface.",
    ],
    implementation: [
      "Built Symfony services and workflow handlers for scheduling, reporting, email parsing, and PDF attachment flows.",
      "Implemented asynchronous processing and notification handling where request-time execution would have been brittle.",
      "Improved Twig and JavaScript admin interfaces to expose business-state transitions more clearly.",
    ],
    uxThinking: [
      "Designed admin-facing flows around state readability and operational decision-making rather than decorative interface patterns.",
      "Reduced ambiguity in multi-step tasks by making system status more visible at the points where operators needed confidence.",
      "Aligned backend transitions with what the admin interface needed to communicate in real time.",
    ],
    metrics: ["1k+ operational workflows/month", "Automated PDF and email handling", "Compliance-critical reporting flows"],
    architecturePreview: ["Scheduling core", "Email parser", "Document pipeline", "Admin operations"],
    stackGroups: ["Backend services", "Async orchestration", "Operations tooling"],
    visualStorySupport: [
      "Workflow diagram showing scheduling, email ingestion, document processing, and reporting outputs.",
      "Admin UI fragment highlighting operational state visibility.",
      "System map showing where synchronous actions ended and async processing took over.",
      "Feature breakdown of reporting, notification, and document-handling responsibilities.",
    ],
  },
  {
    slug: "lokafy",
    name: "Lokafy",
    year: "2021-2025",
    category: "Travel booking platform",
    description:
      "Marketplace booking platform where conversion, reliability, and multi-system coordination all affected whether a booking actually succeeded.",
    summary:
      "Worked across booking flows, API integrations, frontend state, and backend validation for a travel platform serving 10k+ monthly users.",
    contributions: [
      "Built booking workflows across frontend and backend services.",
      "Strengthened API and integration boundaries so partner variability did not break core user flows.",
      "Improved multi-step state handling to keep UI progress aligned with backend transitions.",
      "Contributed to performance, reusable frontend systems, and delivery quality across the product.",
    ],
    impact: [
      "Supported a booking product serving more than 10,000 monthly users.",
      "Improved resilience in a multi-step flow affected by third-party dependencies.",
      "Reduced user friction across product journeys where performance and conversion were tightly linked.",
    ],
    stack: ["Django", "Django REST Framework", "Flask", "Python", "Vue.js", "React", "Tailwind CSS", "REST APIs", "GCP", "CI/CD"],
    context:
      "Lokafy was a booking-driven marketplace where successful conversion depended on the product coordinating frontend state, backend validation, external APIs, and long-running booking tasks without losing user trust.",
    problem:
      "The booking journey had to remain coherent across several steps and services, even when partner systems were slow, inconsistent, or outside the team’s control.",
    constraints: [
      "10k+ monthly users meant reliability issues had direct product and revenue impact.",
      "External APIs introduced variability that the application could not fully control.",
      "Performance decisions mattered because latency and friction affected conversion.",
    ],
    approach: [
      "Modeled booking as a full workflow rather than a set of disconnected screens.",
      "Used backend validation and API contracts to keep state transitions reliable across clients and integrations.",
      "Pushed integration-dependent work into more resilient execution paths where synchronous handling created UX and reliability risk.",
    ],
    implementation: [
      "Built booking flow logic across Django, DRF, Flask, React, and Vue-based product surfaces.",
      "Worked on partner integrations, REST interfaces, and background jobs that kept booking state recoverable.",
      "Improved reusable frontend components and flow-level UI consistency across high-traffic journeys.",
    ],
    uxThinking: [
      "Reduced friction in multi-step journeys by aligning frontend progress with backend expectations instead of letting each side drift.",
      "Treated performance as part of the booking experience, especially where latency increased drop-off risk.",
      "Used reusable patterns so critical product flows felt more consistent across the platform.",
    ],
    metrics: ["10k+ monthly users", "High-conversion booking flow", "Multiple third-party integrations"],
    architecturePreview: ["Booking state", "Partner APIs", "Validation boundary", "Background jobs"],
    stackGroups: ["Product frontend", "Platform backend", "Cloud delivery"],
    visualStorySupport: [
      "Booking journey map showing frontend steps, validation points, and asynchronous transitions.",
      "Architecture diagram of partner API boundaries and recovery paths.",
      "UI fragments from critical booking steps before and after flow improvements.",
      "Feature breakdown of booking orchestration, validation, and integration handling.",
    ],
  },
  {
    slug: "cyberme",
    name: "Cyberme",
    year: "2021-2022",
    category: "Internal platforms and admin systems",
    description:
      "Internal API-backed systems and delivery tooling built to improve repeatability, maintainability, and engineering confidence.",
    summary:
      "Built internal backend tooling, validation workflows, and delivery improvements that made engineering execution more reliable across environments.",
    contributions: [
      "Built internal backend automation and API-driven tooling.",
      "Integrated BrowserStack into Django validation workflows.",
      "Improved deployment and server configuration practices for safer releases.",
    ],
    impact: [
      "Improved confidence in multi-environment validation and release workflows.",
      "Reduced delivery friction through backend automation and cleaner tooling.",
      "Made internal systems easier to evolve without accumulating operational debt.",
    ],
    stack: ["Django", "Python", "Internal APIs", "BrowserStack", "Server configuration", "Deployment workflows"],
    context:
      "Cyberme’s internal systems supported engineering and operational workflows where maintainability, validation coverage, and delivery repeatability mattered more than presentation-heavy UI.",
    problem:
      "The team needed internal systems and delivery workflows that could scale with product work without becoming brittle, manual, or overly dependent on one-off operational fixes.",
    constraints: [
      "Internal tools still needed long-term maintainability despite being non-marketing surfaces.",
      "Validation had to cover devices and browsers without adding heavy manual overhead.",
      "Release practices needed to become repeatable rather than person-dependent.",
    ],
    approach: [
      "Built API-backed internal tools so workflows stayed scriptable and easier to evolve.",
      "Treated validation infrastructure as part of product reliability rather than separate QA work.",
      "Improved deployment practices with an emphasis on repeatability and lower operational friction.",
    ],
    implementation: [
      "Built Django and Python-based internal tooling for backend automation and API-driven operations.",
      "Integrated BrowserStack into the validation environment to increase release confidence.",
      "Worked on deployment and server configuration improvements that made shipping cleaner and more repeatable.",
    ],
    uxThinking: [
      "Kept internal tooling pragmatic but still readable so engineers and operators could use it without friction.",
      "Optimized for maintainability and task clarity rather than presentation-heavy interface work.",
      "Improved workflow confidence by reducing invisible operational complexity behind common engineering tasks.",
    ],
    metrics: ["Cross-browser validation coverage", "Internal API-backed tooling", "Safer repeatable deployment workflows"],
    architecturePreview: ["Validation layer", "Internal tooling", "Server config", "Delivery checks"],
    stackGroups: ["Backend tooling", "Validation systems", "Release engineering"],
    visualStorySupport: [
      "System map of internal tooling, validation environment, and deployment flow.",
      "Workflow visualization showing where automation removed manual engineering steps.",
      "Feature breakdown of internal APIs, validation orchestration, and release support.",
      "UI fragments from admin or validation interfaces to demonstrate real operational usage.",
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
