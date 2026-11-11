"use client";

import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "bv-exit-intent-dismissed";
const PLAYGROUND_URL = "https://app.bracketview.in/?sample=api-error";
const APP_URL = "https://app.bracketview.in";

const ExitIntentModal = () => {
  const [open, setOpen] = useState(false);

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      /* ignore */
    }

    const isDesktop = () =>
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const onMouseOut = (event: MouseEvent) => {
      if (!isDesktop()) return;
      if (event.clientY > 0) return;
      if (event.relatedTarget != null) return;
      setOpen(true);
    };

    document.addEventListener("mouseout", onMouseOut);
    return () => document.removeEventListener("mouseout", onMouseOut);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-intent-title"
      onClick={dismiss}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-4 top-4 rounded-lg p-1 text-muted-foreground transition-colors hover:bg-subtle hover:text-foreground"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <p className="text-xs font-medium text-muted-foreground">
          Before you go
        </p>
        <h2
          id="exit-intent-title"
          className="mt-2 text-xl font-semibold text-foreground sm:text-2xl"
        >
          Try the playground with a sample API error
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Open BracketView with a realistic malformed payload — repair,
          validate, and explore the tree without signing up.
        </p>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Link
            href={PLAYGROUND_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={dismiss}
            className="press inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/85 transition-colors"
          >
            Open Playground
            <ArrowUpRight size={16} aria-hidden />
          </Link>
          <Link
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={dismiss}
            className="press inline-flex h-11 flex-1 items-center justify-center rounded-full border border-line px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
          >
            Open the workspace
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ExitIntentModal;
