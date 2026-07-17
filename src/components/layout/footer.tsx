import Link from "next/link";

const GROUPS = [
  {
    title: "Studio",
    links: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Work", href: "/portfolio" },
      { label: "Tools", href: "/tools" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "/services#web" },
      { label: "Mobile Apps", href: "/services#mobile" },
      { label: "UI/UX Design", href: "/services#design" },
      { label: "API Integration", href: "/services#api" },
      { label: "Cloud & DevOps", href: "/services#cloud" },
      { label: "AI Solutions", href: "/services#ai" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "GitHub ↗", href: "https://github.com" },
      { label: "LinkedIn ↗", href: "https://linkedin.com" },
      { label: "Twitter / X ↗", href: "https://twitter.com" },
      { label: "Dribbble ↗", href: "https://dribbble.com" },
      { label: "Instagram ↗", href: "https://instagram.com" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Massive wordmark */}
        <div className="relative overflow-hidden border-b border-line py-10">
          <h2
            aria-hidden
            className="font-display text-[22vw] font-semibold leading-[0.85] tracking-[-0.06em] text-ink"
          >
            KALOPE
          </h2>
          <span className="absolute right-0 top-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-faint">
            <span className="inline-block h-1.5 w-1.5 bg-accent animate-blink" />
            Available — Q2 2026
          </span>
        </div>

        <div className="grid gap-10 py-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
              [ contact.direct ]
            </p>
            <a
              href="mailto:kalopetechservices@gmail.com"
              className="mt-4 block font-display text-3xl font-medium hover:text-accent md:text-4xl"
            >
              kalopetechservices@gmail.com
            </a>
            <a
              href="tel:+919341492504"
              className="mt-2 block font-mono text-sm text-ink-muted hover:text-ink"
            >
              +91 93414 92504
            </a>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-ink-muted">
              Kalope Tech — an independent studio building scalable, reliable,
              and well-crafted digital products for ambitious teams.
              <br />
              <span className="mt-3 block text-ink-faint">
                2635 Delmar Street, Kingston, Ontario, Canada — K7P 0H9
              </span>
            </p>
          </div>

          {GROUPS.map((group) => (
            <div key={group.title} className="md:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                {group.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-ink-muted hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-1">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
              Base
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-ink-muted">
              Kingston / CA<br />
              44.2312° N<br />
              76.4860° W
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-line py-6 text-[12px] text-ink-faint md:flex-row md:items-center">
          <p className="font-mono uppercase tracking-widest">
            © 2026 Kalope Tech — All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-widest">
            Crafted with intent. v1.0.0
          </p>
        </div>
      </div>
    </footer>
  );
}
