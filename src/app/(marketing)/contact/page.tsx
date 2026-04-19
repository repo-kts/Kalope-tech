import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { ContactForm } from "@/components/forms/contact-form";
import { ScrollContactModal } from "@/components/ui/contact-modal";

export const metadata: Metadata = {
  title: "Contact — Kalope Tech",
  description:
    "Start a project with Kalope Tech. We reply within one business day.",
};

const CHANNELS = [
  { label: "Email", value: "contact@kalope.tech", href: "mailto:contact@kalope.tech" },
  { label: "Phone", value: "+91 93414 92504", href: "tel:+919341492504" },
  { label: "Address", value: "6H/19 Bhoothnath Road\nBahadurpur Housing Colony\nPatna — 800026, Bihar, IN" },
  { label: "Hours", value: "Mon – Fri · 09:00 → 19:00 IST" },
];

export default function ContactPage() {
  return (
    <>
      <ScrollContactModal threshold={450} />
      <PageIntro
        index="04"
        eyebrow="Contact"
        title={
          <>
            Tell us <span className="italic text-ink-muted">everything</span>.
          </>
        }
        subtitle="Briefs, RFPs, half-formed ideas — all welcome. Send us a note and we'll reply within one business day with honest thoughts and next steps."
      />

      {/* Form + info */}
      <section className="border-b border-line bg-bg">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-36">
          <div className="md:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
              [ 01 ] · The form
            </p>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-[0.95] tracking-tight md:text-5xl">
              Send a transmission.
            </h2>
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
              [ 02 ] · Or — directly
            </p>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {CHANNELS.map((c) => (
                <li key={c.label} className="py-5">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                    {c.label}
                  </p>
                  {c.href ? (
                    <a
                      href={c.href}
                      className="mt-2 block whitespace-pre-line text-[17px] text-ink hover:text-accent"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-ink-muted">
                      {c.value}
                    </p>
                  )}
                </li>
              ))}
            </ul>

            <p className="mt-10 font-mono text-[11px] uppercase tracking-widest text-ink-faint">
              [ 03 ] · Follow along
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["LinkedIn", "Twitter", "GitHub", "Dribbble", "Instagram"].map(
                (s) => (
                  <a
                    key={s}
                    href="#"
                    className="inline-flex h-9 items-center border border-line px-3 font-mono text-[11px] uppercase tracking-widest text-ink-muted transition-colors hover:border-ink hover:text-ink"
                  >
                    {s} ↗
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map — stylized SVG */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                [ 04 ] · Base of operations
              </p>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                Patna, Bihar — IN.
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=6H%2F19+Bhoothnath+Road%2C+Bahadurpur+Housing+Colony%2C+Patna%2C+Bihar+800026%2C+India"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2.5 border border-ink bg-ink px-5 text-[13px] font-medium text-bg transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="h-4 w-4"
                >
                  <path d="M12 21s-7-7.2-7-12a7 7 0 1114 0c0 4.8-7 12-7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <span>Get directions</span>
                <span className="inline-block transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </a>
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                25.6093° N · 85.1376° E
              </p>
            </div>
          </div>

          <div className="mt-10 aspect-[16/7] w-full overflow-hidden border border-line bg-bg">
            <MapFrame />
          </div>
        </div>
      </section>
    </>
  );
}

function MapFrame() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 bg-grid-sm opacity-60" />
      {/* Roads */}
      <svg
        viewBox="0 0 800 350"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="var(--line)" strokeWidth="1.2" fill="none">
          <path d="M0 180 L800 210" />
          <path d="M120 0 L200 350" />
          <path d="M400 0 L420 350" />
          <path d="M650 0 L630 350" />
          <path d="M0 70 L800 50" />
          <path d="M0 290 L800 260" />
        </g>
        <g stroke="var(--ink-muted)" strokeWidth="0.5" fill="none" opacity="0.5">
          <circle cx="410" cy="195" r="30" />
          <circle cx="410" cy="195" r="60" />
          <circle cx="410" cy="195" r="100" />
        </g>
        {/* Pin */}
        <g transform="translate(410 195)">
          <circle r="8" fill="var(--accent)" />
          <circle r="14" fill="none" stroke="var(--accent)" strokeWidth="1.5" opacity="0.7">
            <animate attributeName="r" from="8" to="30" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" from="0.7" to="0" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>
      {/* Corner labels */}
      <div className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-widest text-ink-faint">
        BHOOTHNATH RD · PAT
      </div>
      <div className="absolute right-4 top-4 font-mono text-[10px] uppercase tracking-widest text-ink-faint">
        Bahadurpur / HQ
      </div>
      <div className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-widest text-ink-faint">
        [ Approx. visualization ]
      </div>
      <div className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest text-ink-faint">
        N ↑
      </div>
    </div>
  );
}
