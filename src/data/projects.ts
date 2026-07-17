export type Project = {
  id: string;
  idx: string;
  client: string;
  title: string;
  description: string;
  year: string;
  tags: string[];
  featured?: boolean;
  gradient: string;
  /** Live project URL. If set and no `thumbnail`, screenshot is auto-generated. */
  url?: string;
  /** Manual thumbnail override. Can be /images/xyz.png (public) or a full URL. */
  thumbnail?: string;
};

/**
 * Returns an image URL for a project's thumbnail.
 * Priority: explicit thumbnail → Microlink screenshot from `url` → null (use gradient).
 */
export function getProjectThumbnail(p: Project): string | null {
  if (p.thumbnail) return p.thumbnail;
  if (p.url) {
    const params = new URLSearchParams({
      url: p.url,
      screenshot: "true",
      meta: "false",
      embed: "screenshot.url",
      "viewport.width": "1280",
      "viewport.height": "960",
      "viewport.deviceScaleFactor": "1",
      // Wait for the page to fully load and hydrate before snapping
      waitUntil: "networkidle0",
      waitFor: "4500",
      scroll: "true",
      "overlay.browser": "false",
      type: "jpeg",
    });
    return `https://api.microlink.io/?${params.toString()}`;
  }
  return null;
}

export const projects: Project[] = [
  {
    id: "trio-ev",
    idx: "01",
    client: "Trio EV",
    title: "Drive smart. Go green.",
    description:
      "Brand site for an electric vehicle company — sustainability-led storytelling paired with a clean, performance-minded product showcase.",
    year: "2025",
    tags: ["Brand Site", "EV", "Web"],
    featured: true,
    url: "https://trioev.com/",
    gradient:
      "radial-gradient(ellipse at 70% 30%, #22d3ee 0%, transparent 50%), radial-gradient(ellipse at 30% 80%, #d4ff3a 0%, transparent 40%), #0a0b0d",
  },
  {
    id: "pagz",
    idx: "02",
    client: "PAGZ",
    title: "Custom print, on demand.",
    description:
      "An end-to-end online printing platform — from business cards to large format — with live previews, instant quotes, and order tracking.",
    year: "2025",
    tags: ["E-commerce", "Web App", "Print"],
    featured: true,
    url: "https://pagz.in",
    gradient:
      "radial-gradient(ellipse at 20% 20%, #d4ff3a 0%, transparent 45%), radial-gradient(ellipse at 80% 60%, #6b7280 0%, transparent 50%), #0a0b0d",
  },
  {
    id: "atari",
    idx: "03",
    client: "Atari",
    title: "A retro-inspired web client.",
    description:
      "A modern, browser-based client app — tight, minimal, and built for speed. Shipped on Vercel with CI/CD and preview deploys.",
    year: "2025",
    tags: ["Web App", "Frontend", "React"],
    featured: true,
    url: "https://atari-client.vercel.app/",
    gradient:
      "radial-gradient(ellipse at 80% 20%, #d4ff3a 0%, transparent 40%), radial-gradient(ellipse at 20% 80%, #3b82f6 0%, transparent 50%), #0a0b0d",
  },
  {
    id: "charging-trio-ev",
    idx: "04",
    client: "Charging Trio EV",
    title: "Go green with our charging station",
    description:
      "Brand site for an EV Charging !",
    year: "2025",
    tags: ["Brand Site", "EV", "Web"],
    featured: true,
    url: "https://charging.trioev.com/",
    gradient:
      "radial-gradient(ellipse at 70% 30%, #22d3ee 0%, transparent 50%), radial-gradient(ellipse at 30% 80%, #d4ff3a 0%, transparent 40%), #0a0b0d",
  },
];
