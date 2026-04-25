export type ToolStatus = "Live" | "Beta" | "Coming soon";

export type Tool = {
  id: string;
  idx: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  url: string;
  status: ToolStatus;
  features?: string[];
};

export const tools: Tool[] = [
  {
    id: "auto-proposal-maker",
    idx: "01",
    name: "AutoProposalMaker",
    tagline: "AI-powered proposal generation for service businesses.",
    description:
      "Automates proposal writing end-to-end — feed in project details, pick an industry template, and ship a polished, multi-currency PDF in minutes instead of hours.",
    category: "AI / Automation",
    url: "https://autoproposalmaker.onrender.com/",
    status: "Live",
    features: [
      "AI-assisted proposal writing",
      "15+ industry-specific templates",
      "Customizable scope modules",
      "Real-time PDF preview",
      "Multi-currency (INR, USD)",
    ],
  },
];
