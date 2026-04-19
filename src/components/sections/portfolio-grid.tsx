import Image from "next/image";
import Link from "next/link";
import { SectionLabel } from "@/components/ui/section-label";
import { projects, getProjectThumbnail } from "@/data/projects";
import { Button } from "@/components/ui/button";

export function PortfolioGrid({ limit }: { limit?: number }) {
  const items = limit ? projects.slice(0, limit) : projects;

  return (
    <section className="relative border-b border-line bg-bg">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel index="04">Selected work</SectionLabel>
            <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
              Recent shipments.
            </h2>
          </div>
          {limit && (
            <Button href="/portfolio" variant="secondary">
              View all work
            </Button>
          )}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {items.map((p, i) => {
            const thumbnail = getProjectThumbnail(p);
            const isExternal = !!p.url;
            const featured = i === 0 && !limit;
            const host = p.url ? new URL(p.url).hostname.replace("www.", "") : null;

            return (
              <Link
                key={p.id}
                href={p.url ?? "/portfolio"}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className={`group relative flex flex-col overflow-hidden border border-line bg-surface transition-colors hover:border-ink ${
                  featured ? "md:col-span-2" : ""
                }`}
              >
                {/* Browser-chrome frame */}
                <div className="flex items-center justify-between gap-3 border-b border-line bg-bg px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full border border-line" />
                    <span className="h-2.5 w-2.5 rounded-full border border-line" />
                    <span className="h-2.5 w-2.5 rounded-full border border-line" />
                  </div>
                  <div className="flex max-w-[60%] items-center gap-2 truncate border border-line bg-surface px-3 py-1 font-mono text-[11px] text-ink-muted">
                    <span className="text-accent">●</span>
                    <span className="truncate">{host ?? "preview"}</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                    [{p.idx}]
                  </span>
                </div>

                {/* Visual area — clean, no overlay */}
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
                  {thumbnail ? (
                    <Image
                      src={thumbnail}
                      alt={`${p.client} — ${p.title}`}
                      fill
                      unoptimized
                      sizes={
                        featured
                          ? "(min-width: 1440px) 1400px, 100vw"
                          : "(min-width: 768px) 50vw, 100vw"
                      }
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="absolute inset-0" style={{ background: p.gradient }} />
                  )}
                </div>

                {/* Meta panel */}
                <div className="flex flex-1 flex-col justify-between gap-6 border-t border-line p-6 md:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                        <span className="text-accent">●</span> {p.client} · {p.year}
                      </p>
                      <span className="flex h-8 w-8 items-center justify-center border border-line text-ink-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                        {isExternal ? "↗" : "→"}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                      {p.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-muted">
                      {p.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
