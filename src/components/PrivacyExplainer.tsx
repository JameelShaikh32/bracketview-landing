import Reveal from "@/components/motion/Reveal";
import { Lock, MonitorSmartphone, Server } from "lucide-react";
import Link from "next/link";

const PrivacyVisual = () => {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-line bg-subtle p-6 sm:p-8"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,156,28,0.12),_transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_right,_rgba(255,156,28,0.08),_transparent_55%)]" />

      <div className="relative space-y-4">
        <div className="rounded-2xl border border-emerald-500/25 bg-surface p-4 dark:border-emerald-400/20">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
              <MonitorSmartphone size={20} strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">
                In your browser
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                View · Format · Validate · JSONPath · jq
              </p>
            </div>
            <Lock
              size={16}
              className="ml-auto text-emerald-600 dark:text-emerald-400"
              strokeWidth={2}
            />
          </div>
          <div className="mt-4 rounded-xl bg-background/80 p-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
            <span className="text-emerald-700 dark:text-emerald-400">$</span>{" "}
            parse → tree → search
            <br />
            <span className="text-muted-foreground">
              {"// stays on this device"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 px-2">
          <div className="h-px flex-1 border-t border-dashed border-line" />
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Only when you choose
          </span>
          <div className="h-px flex-1 border-t border-dashed border-line" />
        </div>

        <div className="rounded-2xl border border-line bg-surface p-4">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-subtle text-foreground">
              <Server size={20} strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">
                Optional cloud paths
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                AI repair · Snapshots · Webhooks · History
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PrivacyExplainer = () => {
  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className="relative w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div className="order-2 lg:order-1">
                <PrivacyVisual />
              </div>

              <div className="order-1 lg:order-2">
                <h2
                  id="privacy-heading"
                  className="text-3xl font-semibold text-foreground sm:text-4xl leading-[1.1] tracking-[-0.03em]"
                >
                  Privacy and security
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  Core viewing, formatting, validation, JSONPath, and jq run in
                  your browser. Optional AI repair and conversion, encrypted
                  snapshot links, Webhook Tester, and signed-in history previews
                  use BracketView servers (and AI providers for AI features)
                  when you choose them. Do not paste secrets into optional cloud
                  features unless you accept that risk.
                </p>
                <ul className="mt-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  <li>Local-first for everyday JSON inspection and editing</li>
                  <li>Clear prompts before sharing or sending data to AI</li>
                  <li>App workspace is ad-free</li>
                </ul>
                <p className="mt-6 text-sm">
                  <Link
                    href="/privacy"
                    className="font-medium link"
                  >
                    Read the privacy policy
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default PrivacyExplainer;
