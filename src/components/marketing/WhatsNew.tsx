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
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="p-6 sm:p-10 rounded-2xl border border-line bg-surface transition-colors">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  November 2026
                </p>
                <h2
                  id="whats-new-heading"
                  className="mt-2 text-2xl font-semibold sm:text-3xl"
                >
                  What’s new
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  BracketView {DESKTOP_VERSION} — JWT Decoder in the main nav,
                  YAML import to JSON, webhook handoff to Viewer/Diff/Schema,
                  and Types under More.
                </p>
              </div>
              <Link
                href="/changelog"
                className="inline-flex min-h-11 shrink-0 items-center text-sm font-medium link"
              >
                Full changelog
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {items.map((item) => (
                <li key={item.title}>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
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
