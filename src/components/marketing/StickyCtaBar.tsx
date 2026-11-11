"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const APP_URL = "https://app.bracketview.in";

const StickyCtaBar = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 hidden px-3 pb-3 transition-all duration-300 md:block sm:px-4 sm:pb-4 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
      role="region"
      aria-label="Quick actions"
    >
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-full border border-line bg-surface/90 py-2 pl-6 pr-2 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.2)] backdrop-blur-xl">
        <p className="hidden text-sm font-medium text-foreground sm:block">
          Debug JSON faster — five views, nine languages
        </p>
        <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
          <Link
            href="/downloads"
            className="press inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-subtle hover:text-foreground sm:px-4"
          >
            <Image
              src="/logo.webp"
              alt="BracketView logo"
              width={16}
              height={16}
              sizes="16px"
              className="size-4"
            />
            Download
          </Link>
          <Link
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
          >
            Open the workspace
            <ArrowUpRight size={14} aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StickyCtaBar;
