"use client";

import { Check, Link2 } from "lucide-react";
import { useState } from "react";

type ShareButtonsProps = {
    url: string;
    title: string;
};

export default function ShareButtons({ url, title }: ShareButtonsProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard unavailable
        }
    };

    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);

    return (
        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-6">
            <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                Share
            </span>
            <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-canvas px-3.5 py-1.5 text-xs font-medium text-primary transition-colors hover:border-accent hover:text-accent cursor-pointer"
            >
                {copied ? (
                    <>
                        <Check className="size-3.5 text-accent" aria-hidden="true" />
                        Copied
                    </>
                ) : (
                    <>
                        <Link2 className="size-3.5" aria-hidden="true" />
                        Copy link
                    </>
                )}
            </button>
            <a
                href={`https://x.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-canvas px-3.5 py-1.5 text-xs font-medium text-primary transition-colors hover:border-accent hover:text-accent"
            >
                X <span aria-hidden="true">↗</span>
            </a>
            <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-canvas px-3.5 py-1.5 text-xs font-medium text-primary transition-colors hover:border-accent hover:text-accent"
            >
                LinkedIn <span aria-hidden="true">↗</span>
            </a>
        </div>
    );
}
