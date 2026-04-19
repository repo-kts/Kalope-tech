import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { CTA } from "@/components/sections/cta";
import { ServiceIcon } from "@/components/ui/service-icon";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services — Kalope Tech",
  description:
    "Web, mobile, design, API, cloud, and AI. Six disciplines. One studio.",
};

const PROCESS = [
  { idx: "01", title: "Discover", body: "Workshops, interviews, and technical audits. We surface real problems before proposing solutions." },
  { idx: "02", title: "Define", body: "Scope, architecture, and success metrics. A roadmap you can actually defend to your board." },
  { idx: "03", title: "Design", body: "Interfaces, systems, and flows — prototyped in high-fidelity before engineering begins." },
  { idx: "04", title: "Build", body: "Weekly releases. Public task boards. Code review by senior engineers at every step." },
  { idx: "05", title: "Launch & evolve", body: "Observability, analytics, and ongoing iteration. We stick around long after go-live." },
];

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        index="02"
        eyebrow="What we do"
        title={
          <>
            Six disciplines.<br />
            <span className="italic text-ink-muted">One studio.</span>
          </>
        }
        subtitle="Design, engineering, and systems thinking — under one roof. Every engagement is small, senior, and deeply hands-on."
      />

      {/* Services list */}
      <section className="border-b border-line bg-bg">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          {services.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className={`group grid grid-cols-1 gap-8 py-16 md:grid-cols-12 md:gap-12 md:py-24 ${
                i !== services.length - 1 ? "border-b border-line" : ""
              }`}
            >
              {/* Left — icon + index */}
              <div className="md:col-span-3">
                <div className="sticky top-24">
                  <div className="flex h-14 w-14 items-center justify-center border border-line bg-surface text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                    <ServiceIcon id={s.id} className="h-6 w-6" />
                  </div>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                    [ {s.idx} ]
                  </p>
                </div>
              </div>

              {/* Center — title & description */}
              <div className="md:col-span-6">
                <h2 className="font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
                  {s.title}
                </h2>
                <p className="mt-6 font-display text-xl italic text-ink-muted md:text-2xl">
                  {s.tagline}
                </p>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-muted">
                  {s.description}
                </p>

                <div className="mt-10">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                    [ Deliverables ]
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-1 sm:grid-cols-2">
                    {s.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-2 text-[15px]"
                      >
                        <span className="text-accent">→</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right — stack */}
              <div className="md:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                  [ Stack ]
                </p>
                <ul className="mt-4 space-y-2">
                  {s.stack.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center justify-between border-b border-line py-3 font-mono text-[13px]"
                    >
                      <span>{tech}</span>
                      <span className="text-ink-faint">·</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
          <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
            [ 03 ] · How we work
          </p>
          <h2 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
            From brief to <span className="italic text-ink-muted">production-grade</span>, in five phases.
          </h2>

          <div className="mt-16 grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-5">
            {PROCESS.map((p) => (
              <div key={p.idx} className="flex flex-col gap-6 bg-surface p-6 md:p-8">
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                  / {p.idx}
                </p>
                <h3 className="font-display text-2xl font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-ink-muted">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
