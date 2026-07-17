"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SectionLabel } from "@/components/ui/section-label";
import { projects, getProjectThumbnail } from "@/data/projects";

/**
 * The Showroom Index — an editorial split view of the studio's work.
 * Left: a typographic ledger of every project. Right: one live-preview
 * panel that swaps to whichever row is hovered or focused.
 * Collapses to stacked cards on small screens where hover isn't available.
 */
export function PortfolioShowroom() {
  const [active, setActive] = useState(0);
  const current = projects[active];
  const host = (url?: string) =>
    url ? new URL(url).hostname.replace("www.", "") : "preview";

  return (
    <section className="relative border-b border-line bg-bg">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28">
        <div className="flex items-end justify-between gap-6 border-b border-line pb-6">
          <SectionLabel index="04">The index</SectionLabel>
          <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
            {String(projects.length).padStart(2, "0")} projects · 2025—26
          </span>
        </div>

        {/* ── Desktop: split showroom ─────────────────────────── */}
        <div className="mt-2 hidden md:grid md:grid-cols-[1fr_1.05fr] lg:grid-cols-[1fr_1.15fr]">
          {/* Ledger */}
          <ul className="border-r border-line">
            {projects.map((p, i) => {
              const isActive = i === active;
              return (
                <li key={p.id}>
                  <Link
                    href={p.url ?? "/portfolio"}
                    target={p.url ? "_blank" : undefined}
                    rel={p.url ? "noopener noreferrer" : undefined}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group relative flex items-baseline gap-5 border-b border-line py-8 pr-6 transition-colors"
                  >
                    {/* Active accent marker */}
                    <span
                      className={`absolute left-0 top-0 h-full w-[3px] origin-top bg-accent transition-transform duration-300 ${
                        isActive ? "scale-y-100" : "scale-y-0"
                      }`}
                      aria-hidden
                    />
                    <span
                      className={`shrink-0 pl-5 font-mono text-[12px] tabular-nums transition-colors ${
                        isActive ? "text-accent" : "text-ink-faint"
                      }`}
                    >
                      {p.idx}
                    </span>
                    <span className="flex-1">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                        {p.client} · {p.year}
                      </span>
                      <span
                        className={`mt-2 block font-display text-3xl font-semibold leading-[1.05] tracking-tight transition-[transform,color] duration-300 lg:text-4xl ${
                          isActive
                            ? "translate-x-1 text-ink"
                            : "text-ink-muted group-hover:text-ink"
                        }`}
                      >
                        {p.title}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 self-center text-lg transition-colors ${
                        isActive ? "text-accent" : "text-ink-faint"
                      }`}
                      aria-hidden
                    >
                      ↗
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Sticky preview */}
          <div className="pl-8 lg:pl-12">
            <div className="sticky top-24">
              <PreviewFrame project={current} host={host(current.url)} />
              <div className="mt-7">
                <p className="max-w-xl text-[15px] leading-relaxed text-ink-muted">
                  {current.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {current.tags.map((t) => (
                    <span
                      key={t}
                      className="whitespace-nowrap border border-line bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-ink-muted"
                    >
                      {t}
                    </span>
                  ))}
                  {current.url && (
                    <Link
                      href={current.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex h-9 items-center gap-2 border border-ink bg-ink px-4 font-mono text-[11px] uppercase tracking-widest text-bg transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink"
                    >
                      Visit site ↗
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Mobile: stacked cards ───────────────────────────── */}
        <div className="mt-8 flex flex-col gap-6 md:hidden">
          {projects.map((p) => (
            <Link
              key={p.id}
              href={p.url ?? "/portfolio"}
              target={p.url ? "_blank" : undefined}
              rel={p.url ? "noopener noreferrer" : undefined}
              className="group flex flex-col border border-line bg-surface"
            >
              <PreviewFrame project={p} host={host(p.url)} />
              <div className="border-t border-line p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                  <span className="text-accent">{p.idx}</span> · {p.client} ·{" "}
                  {p.year}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="whitespace-nowrap border border-line bg-bg px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-ink-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function PreviewFrame({
  project,
  host,
}: {
  project: (typeof projects)[number];
  host: string;
}) {
  const thumbnail = getProjectThumbnail(project);
  return (
    <div className="overflow-hidden border border-line bg-surface">
      {/* Browser chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-line bg-bg px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-line" />
          <span className="h-2.5 w-2.5 rounded-full border border-line" />
          <span className="h-2.5 w-2.5 rounded-full border border-line" />
        </div>
        <div className="flex max-w-[70%] items-center gap-2 truncate border border-line bg-surface px-3 py-1 font-mono text-[11px] text-ink-muted">
          <span className="text-accent">●</span>
          <span className="truncate">{host}</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
          [{project.idx}]
        </span>
      </div>
      {/* Screen */}
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
        {thumbnail ? (
          <Image
            key={thumbnail}
            src={thumbnail}
            alt={`${project.client} — ${project.title}`}
            fill
            unoptimized
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover object-top animate-reveal"
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{ background: project.gradient }}
          />
        )}
      </div>
    </div>
  );
}
