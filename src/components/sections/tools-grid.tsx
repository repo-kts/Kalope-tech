import { tools, type ToolStatus } from "@/data/tools";

const STATUS_STYLES: Record<ToolStatus, string> = {
  Live: "border-accent bg-accent text-accent-ink",
  Beta: "border-ink bg-bg text-ink",
  "Coming soon": "border-line bg-surface text-ink-muted",
};

export function ToolsGrid() {
  const count = tools.length;
  const gridCols =
    count === 1
      ? "max-w-2xl mx-auto"
      : count === 2
        ? "md:grid-cols-2 max-w-5xl mx-auto"
        : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="border-b border-line bg-bg">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28">
        <div className={`grid grid-cols-1 gap-px border border-line bg-line ${gridCols}`}>
          {tools.map((t) => (
            <a
              key={t.id}
              href={t.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-between gap-10 overflow-hidden bg-bg p-8 transition-colors hover:bg-surface md:p-10"
            >
              {/* Top — index + status */}
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                  [{t.idx}]
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[10px] uppercase tracking-widest ${STATUS_STYLES[t.status]}`}
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
                  {t.status}
                </span>
              </div>

              {/* Middle — name + tagline + features */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                  {t.category}
                </p>
                <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight">
                  {t.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                  {t.tagline}
                </p>

                {t.features && t.features.length > 0 && (
                  <ul className="mt-6 space-y-1.5">
                    {t.features.slice(0, 4).map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-[13px] text-ink-muted"
                      >
                        <span className="mt-1.5 inline-block h-1 w-1 shrink-0 bg-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Bottom — visit link */}
                <div className="mt-8 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                  <span className="h-px flex-1 bg-line transition-colors group-hover:bg-ink" />
                  <span className="transition-transform group-hover:-translate-x-1">
                    Visit tool
                  </span>
                  <span className="transition-transform group-hover:translate-x-1">
                    ↗
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
