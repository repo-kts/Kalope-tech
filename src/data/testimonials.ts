export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Kalope took our vague, ambitious brief and turned it into a platform our clinicians genuinely enjoy using. They move fast — and the quality shows.",
    name: "Dr. Priya Raman",
    role: "Chief Medical Officer",
    company: "Lumen Health",
    rating: 5,
  },
  {
    quote:
      "The most design-literate engineering team we've worked with. They care about the details nobody sees — and everyone feels.",
    name: "Marcus Okafor",
    role: "Head of Product",
    company: "Oribit Mobility",
    rating: 5,
  },
  {
    quote:
      "Kalope rebuilt our storefront end-to-end in ten weeks. Load times dropped from 3.1s to 0.6s. Conversion is up 22% — month one.",
    name: "Elena Vasquez",
    role: "Founder",
    company: "Studio North",
    rating: 5,
  },
  {
    quote:
      "They shipped an AI copilot that our revenue team actually uses every day. No demo-ware — real, production-grade software.",
    name: "James Hollis",
    role: "VP Engineering",
    company: "Parsec Analytics",
    rating: 5,
  },
];

export const clientLogos = [
  "LUMEN",
  "ORIBIT",
  "STUDIO NORTH",
  "PARSEC",
  "FIELDLINE",
  "HALCYON",
  "NORTHSTAR",
  "ACUITY",
];
