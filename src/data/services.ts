export type Service = {
  id: string;
  idx: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    id: "web",
    idx: "01",
    title: "Web Development",
    tagline: "Fast, resilient, and built to scale.",
    description:
      "Performance-obsessed web platforms — from marketing sites to complex SaaS dashboards — engineered for speed, SEO, and long-term maintainability.",
    deliverables: ["Next.js apps", "CMS integration", "E-commerce", "SSR + ISR", "Analytics"],
    stack: ["Next.js", "React", "TypeScript", "Postgres", "Vercel"],
  },
  {
    id: "mobile",
    idx: "02",
    title: "Mobile Apps",
    tagline: "Native-grade experiences, cross-platform speed.",
    description:
      "iOS and Android apps with tight, considered interactions. Built once, polished for each platform — shipped with observability baked in.",
    deliverables: ["React Native", "Native modules", "App Store delivery", "Push + offline", "Analytics"],
    stack: ["React Native", "Expo", "Swift", "Kotlin", "Firebase"],
  },
  {
    id: "design",
    idx: "03",
    title: "UI / UX Design",
    tagline: "Interfaces that feel inevitable.",
    description:
      "Interface systems that look great and behave beautifully. We design with engineering in mind — token systems, motion specs, and real components.",
    deliverables: ["Product design", "Design systems", "Prototyping", "User research", "Motion"],
    stack: ["Figma", "Framer", "Rive", "ProtoPie"],
  },
  {
    id: "api",
    idx: "04",
    title: "API Integration",
    tagline: "The plumbing that actually holds up.",
    description:
      "REST and GraphQL APIs, webhooks, third-party integrations, and event-driven pipelines — with contracts, types, and tests you can rely on.",
    deliverables: ["REST + GraphQL", "Webhooks", "Auth / OAuth", "Rate-limiting", "OpenAPI docs"],
    stack: ["Node", "tRPC", "GraphQL", "Redis", "Kafka"],
  },
  {
    id: "cloud",
    idx: "05",
    title: "Cloud & DevOps",
    tagline: "Infrastructure as a product.",
    description:
      "Infrastructure you won't fight with. Cloud-native deployments, CI/CD pipelines, observability, and cost controls on AWS, GCP, and Azure.",
    deliverables: ["AWS / GCP / Azure", "Terraform", "CI/CD", "Observability", "Cost audits"],
    stack: ["AWS", "Terraform", "Docker", "Kubernetes", "Grafana"],
  },
  {
    id: "ai",
    idx: "06",
    title: "AI Solutions",
    tagline: "Intelligence that ships.",
    description:
      "LLM applications, retrieval pipelines, agents, and automation — productionized with evals, guardrails, and a focus on measurable outcomes.",
    deliverables: ["LLM apps", "RAG pipelines", "Agents", "Evals + guardrails", "Fine-tuning"],
    stack: ["Claude", "OpenAI", "Pinecone", "LangChain", "Python"],
  },
];
