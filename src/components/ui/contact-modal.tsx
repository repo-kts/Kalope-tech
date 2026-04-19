"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ContactForm } from "@/components/forms/contact-form";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title?: string;
};

function Dialog({
  open,
  onClose,
  eyebrow = "[ Start a project ]",
  title = "Tell us about it.",
}: DialogProps) {
  const [mounted, setMounted] = useState(false);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-[100]"
    >
      <div
        onClick={onClose}
        className="animate-reveal absolute inset-0 bg-black/70 backdrop-blur-sm"
        aria-hidden
      />

      <div className="absolute inset-0 overflow-y-auto">
        <div className="flex min-h-full items-start justify-center p-4 md:p-8">
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-rise relative w-full max-w-3xl border border-line bg-bg shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-5 md:px-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                  <span className="text-accent">●</span> {eyebrow}
                </p>
                <h3
                  id="contact-modal-title"
                  className="mt-1.5 font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl"
                >
                  {title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={onClose}
                className="flex h-10 w-10 flex-none items-center justify-center border border-line text-ink transition-colors hover:bg-ink hover:text-bg"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-4 w-4"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="p-6 md:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

/** Button that opens the contact modal on click. */
export function ContactModalTrigger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const handleClose = useCallback(() => setOpen(false), []);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      <Dialog open={open} onClose={handleClose} />
    </>
  );
}

/**
 * Auto-opens the contact modal once the user has scrolled past `threshold` px.
 * Dismissal is remembered for the session, so closing lets the user scroll
 * the rest of the page freely without the modal re-appearing.
 */
export function ScrollContactModal({
  threshold = 450,
  storageKey = "kalope-contact-scroll-modal",
  eyebrow = "[ Still scrolling? ]",
  title = "Skip ahead — tell us about it.",
}: {
  threshold?: number;
  storageKey?: string;
  eyebrow?: string;
  title?: string;
}) {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let isDismissed = false;
    try {
      isDismissed = sessionStorage.getItem(storageKey) === "1";
    } catch {}

    if (isDismissed) {
      setDismissed(true);
      return;
    }

    const onScroll = () => {
      if (window.scrollY > threshold) {
        setOpen(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold, storageKey]);

  const handleClose = useCallback(() => {
    setOpen(false);
    setDismissed(true);
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch {}
  }, [storageKey]);

  if (dismissed && !open) return null;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      eyebrow={eyebrow}
      title={title}
    />
  );
}
