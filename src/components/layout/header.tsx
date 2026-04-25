"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Index", idx: "00" },
  { href: "/about", label: "About", idx: "01" },
  { href: "/services", label: "Services", idx: "02" },
  { href: "/portfolio", label: "Work", idx: "03" },
  { href: "/tools", label: "Tools", idx: "04" },
  { href: "/contact", label: "Contact", idx: "05" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:px-10">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="relative flex h-7 w-7 items-center justify-center bg-ink text-bg transition-colors group-hover:bg-accent group-hover:text-accent-ink">
            <span className="font-display text-[15px] font-semibold leading-none">K</span>
            <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 bg-accent group-hover:bg-ink" />
          </span>
          <span className="font-display text-[17px] font-semibold tracking-tight">
            Kalope<span className="text-ink-muted">.tech</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-baseline gap-1.5 px-3 py-2 text-[14px] font-medium transition-colors",
                isActive(item.href) ? "text-ink" : "text-ink-muted hover:text-ink"
              )}
            >
              <span className="font-mono text-[10px] text-ink-faint">{item.idx}</span>
              <span>{item.label}</span>
              {isActive(item.href) && (
                <span className="absolute -bottom-0.5 left-3 right-3 h-[2px] bg-accent" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/contact"
            className="hidden h-9 items-center border border-ink bg-ink px-4 text-[13px] font-medium text-bg transition-colors hover:bg-accent hover:border-accent hover:text-accent-ink md:inline-flex"
          >
            Start a project →
          </Link>
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            className="flex h-9 w-9 items-center justify-center border border-line md:hidden"
          >
            <span className="relative block h-[2px] w-4 bg-ink">
              <span
                className={cn(
                  "absolute left-0 block h-[2px] w-4 bg-ink transition-transform",
                  open ? "top-0 rotate-45" : "-top-1.5"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 block h-[2px] w-4 bg-ink transition-transform",
                  open ? "top-0 -rotate-45" : "top-1.5"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-surface md:hidden">
          <nav className="flex flex-col px-6 py-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-baseline justify-between border-b border-line py-4 text-lg font-display",
                  isActive(item.href) ? "text-ink" : "text-ink-muted"
                )}
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-ink-faint">{item.idx}</span>
                  {item.label}
                </span>
                <span className="text-ink-faint">→</span>
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex h-12 items-center justify-center bg-ink text-bg text-sm font-medium"
            >
              Start a project →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
