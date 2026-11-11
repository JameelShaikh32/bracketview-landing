import { DESKTOP_VERSION } from "@/app/data/desktop";
import Reveal from "@/components/motion/Reveal";
import Image from "next/image";
import Link from "next/link";

const WhatIsBracketView = () => {
  return (
    <section
      id="what-is-bracketview"
      aria-label="What is BracketView"
      className="relative w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="text-3xl font-semibold text-foreground sm:text-4xl leading-[1.1] tracking-[-0.03em]">
                  What is BracketView?
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  BracketView is a privacy-first JSON workspace: view, format,
                  validate, query (JSONPath + jq), diff, schema, and types in
                  the browser. See JSON as text, tree, graph, node cards, or a
                  nested table — seven tabs in all, with Stats and JQ beside
                  those views. Dual mode, in Workspace settings, keeps the text
                  editor on the left and Tree, Graph, Node, or Table on the
                  right. The UI is in nine languages (Workspace settings in the
                  header gear). Optional server features: AI, encrypted
                  snapshots, webhook tester, signed-in history. A Windows and
                  Linux desktop app ({DESKTOP_VERSION}) runs the same core tools
                  locally, with no sign-in, AI, or cloud.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Link
                    href="https://app.bracketview.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-sm font-medium link"
                  >
                    Open the workspace
                  </Link>
                  <Link
                    href="/downloads"
                    className="inline-flex min-h-11 items-center text-sm font-medium link"
                  >
                    Download
                  </Link>
                </div>
              </div>

              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-line bg-subtle shadow-[0_24px_60px_-28px_rgba(25,19,20,0.35)] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.55)]">
                  <Image
                    src="/images/what-is-bracketview-light.webp"
                    alt="BracketView JSON viewer with Tree, Graph, Node, Table, and Text tabs"
                    width={1200}
                    height={900}
                    className="h-auto w-full dark:hidden"
                    sizes="(max-width: 1024px) 100vw, 560px"
                  />
                  <Image
                    src="/images/what-is-bracketview-dark.webp"
                    alt="BracketView JSON viewer with Tree, Graph, Node, Table, and Text tabs"
                    width={1200}
                    height={900}
                    className="hidden h-auto w-full dark:block"
                    sizes="(max-width: 1024px) 100vw, 560px"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default WhatIsBracketView;
