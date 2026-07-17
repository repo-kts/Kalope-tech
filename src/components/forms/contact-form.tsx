"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "919341492504";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const body = [
      `Hi Kalope Tech — I'm ${name}.`,
      ``,
      `📧 Email: ${email}`,
      ``,
      message,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;

    // Small delay to show the "Sending…" state, then open WhatsApp
    await new Promise((r) => setTimeout(r, 400));
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className="flex min-h-[400px] flex-col items-start justify-center border border-line bg-surface p-10">
        <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
          [ Redirected to WhatsApp ]
        </span>
        <h3 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
          Finish sending on <span className="italic text-accent">WhatsApp</span>.
        </h3>
        <p className="mt-6 max-w-md leading-relaxed text-ink-muted">
          A WhatsApp window has opened with your message pre-filled. Tap{" "}
          <span className="text-ink">Send</span> there to reach us directly.
          If it didn't open, you can also email{" "}
          <a
            href="mailto:kalopetechservices@gmail.com"
            className="text-ink underline underline-offset-4"
          >
            kalopetechservices@gmail.com
          </a>.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-8 font-mono text-[11px] uppercase tracking-widest text-ink-muted hover:text-ink"
        >
          ← Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <label className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
            01 / Your name
          </label>
          <input
            required
            type="text"
            name="name"
            placeholder="Jane Doe"
            className="field"
          />
        </div>
        <div>
          <label className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
            02 / Email address
          </label>
          <input
            required
            type="email"
            name="email"
            placeholder="jane@company.com"
            className="field"
          />
        </div>
      </div>

      <div>
        <label className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
          03 / What's on your mind?
        </label>
        <textarea
          required
          name="message"
          rows={5}
          placeholder="Tell us about the project, timeline, and any constraints…"
          className="field resize-none"
        />
      </div>

      <div className="flex flex-col items-start justify-between gap-6 border-t border-line pt-8 md:flex-row md:items-center">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-faint">
          <WhatsAppIcon className="h-3.5 w-3.5 text-accent" />
          Goes directly to our team.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex h-12 items-center gap-3 border border-ink bg-ink px-6 text-[14px] font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink hover:border-accent disabled:opacity-60"
        >
          {status === "sending" ? "Sending query…" : "Send query"}
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>
      </div>
    </form>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.5 14.3c-.3-.2-1.7-.9-2-1-.3-.1-.5-.1-.7.2-.2.3-.8.9-1 1.1-.2.2-.4.2-.7.1-.3-.2-1.2-.4-2.4-1.4-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1.1 2.8 1.2 3 .1.2 2.1 3.2 5.1 4.5 1.8.8 2.5.8 3.3.7.5 0 1.5-.6 1.7-1.3.2-.7.2-1.2.1-1.3-.1-.1-.3-.2-.6-.4zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.4 1.3 4.9L2 22l5.3-1.4c1.4.8 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.2.8.9-3.1-.2-.3c-.9-1.3-1.3-2.8-1.3-4.4 0-4.5 3.7-8.2 8.2-8.2 2.2 0 4.3.9 5.8 2.4 1.5 1.5 2.4 3.6 2.4 5.8 0 4.6-3.7 8.3-8.2 8.3z" />
    </svg>
  );
}
