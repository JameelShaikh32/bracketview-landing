import { DESKTOP_VERSION } from "@/app/data/desktop";
import Reveal from "@/components/motion/Reveal";
import Link from "next/link";

const items = [
  {
    title: "JWT Decoder",
    detail:
      "Decode header, payload, and signature segments in the browser. Inspect iat, exp, and nbf. Decode-only — the signature is not verified. Unlimited on Free and Pro.",
  },
  {
    title: "YAML import",
    detail:
      "Viewer, Diff, Schema, Types, and desktop Open accept .yaml/.yml and convert to JSON locally. Not a full YAML editor.",
  },
  {
    title: "Webhook → Viewer, Diff, Schema",
    detail:
      "From a captured JSON or form body, open Viewer, Diff (left), or Schema in one click. Types now lives under More in the app nav.",
  },
] as const;

const WhatsNew = () => {
  return (
    <section
      id="whats-new"
      aria-labelledby="whats-new-heading"
      className="w-full px-4 pb-8 pt-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="rounded-4xl bg-white p-6 sm:p-10 dark:bg-muted">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent-dark dark:text-accent">
                  November 2026
                </p>
                <h2
                  id="whats-new-heading"
                  className="mt-2 text-2xl font-bold sm:text-3xl"
                >
                  What’s new
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-black/70 dark:text-foreground/70">
                  BracketView {DESKTOP_VERSION} — JWT Decoder in the main nav,
                  YAML import to JSON, webhook handoff to Viewer/Diff/Schema,
                  and Types under More.
                </p>
              </div>
              <Link
                href="/changelog"
                className="inline-flex min-h-11 shrink-0 items-center text-sm font-medium text-accent underline-offset-2 hover:underline dark:text-accent-dark"
              >
                Full changelog
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {items.map((item) => (
                <li key={item.title}>
                  <p className="text-sm font-bold">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-black/70 dark:text-foreground/70">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default WhatsNew;
