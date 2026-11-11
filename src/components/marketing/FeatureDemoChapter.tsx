"use client";

import AppWorkspaceShell from "@/components/app-demo/AppWorkspaceShell";
import DemoJSONNode from "@/components/app-demo/DemoJSONNode";
import DemoJSONTable from "@/components/app-demo/DemoJSONTable";
import DemoJSONTree from "@/components/app-demo/DemoJSONTree";
import DemoTextEditor from "@/components/app-demo/DemoTextEditor";
import {
  BROKEN_JSON,
  DEMO_API_RESPONSE,
  FIXED_JSON,
} from "@/components/app-demo/samples";
import Reveal from "@/components/motion/Reveal";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const chapters = [
  {
    id: "node",
    title: "See objects as node cards",
    description:
      "JSON Crack–style canvas: object cards, bezier edges, arrays of objects as table-shaped nodes. Free.",
    href: "/json-viewer",
    cta: "Open Node view",
  },
  {
    id: "table",
    title: "Read JSON as a nested table",
    description:
      "Objects as Key/Value, arrays of objects as columns — expand, collapse, and scroll long lists. Free.",
    href: "/json-viewer",
    cta: "Open Table view",
  },
  {
    id: "tree",
    title: "Explore nested JSON as a tree",
    description:
      "Expand nodes, copy paths, and jump through large API responses without losing context.",
    href: "/json-viewer",
    cta: "Open the workspace",
  },
  {
    id: "ai",
    title: "Repair malformed JSON with AI",
    description:
      "Missing commas, trailing garbage, and truncated payloads — fix locally first, then AI when needed.",
    href: "/ai-json-fixer",
    cta: "Try AI JSON Fixer",
  },
] as const;

const FeatureDemoChapter = () => {
  const [active, setActive] = useState(0);
  const chapter = chapters[active];

  return (
    <section
      id="product-demos"
      aria-labelledby="product-demos-heading"
      className="w-full px-4 py-16 md:py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2
            id="product-demos-heading"
            className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-4xl"
          >
            See the workspace in action
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Hover or select a workflow — previews use the same UI chrome as the
            BracketView app.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <ul className="flex flex-col gap-2">
            {chapters.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className={`w-full rounded-xl border px-5 py-4 text-left transition-colors ${
                    active === index
                      ? "border-line bg-surface text-foreground shadow-sm"
                      : "border-transparent text-foreground hover:bg-subtle"
                  }`}
                >
                  <p className="text-sm font-semibold sm:text-base">{item.title}</p>
                  <p
                    className={`mt-1 text-xs leading-relaxed sm:text-sm ${
                      "text-muted-foreground"
                    }`}
                  >
                    {item.description}
                  </p>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex min-h-80 flex-col overflow-hidden rounded-2xl border border-line bg-[#ededed] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.25)] dark:border-dark-border dark:bg-dark-bg sm:min-h-96">
            {chapter.id === "node" ? (
              <AppWorkspaceShell
                className="min-h-0 flex-1"
                activeTab="node"
                footer="Node view · free"
              >
                <DemoJSONNode data={DEMO_API_RESPONSE} />
              </AppWorkspaceShell>
            ) : null}

            {chapter.id === "table" ? (
              <AppWorkspaceShell
                className="min-h-0 flex-1"
                activeTab="table"
                footer="Table view · free"
              >
                <DemoJSONTable data={DEMO_API_RESPONSE} />
              </AppWorkspaceShell>
            ) : null}

            {chapter.id === "tree" ? (
              <AppWorkspaceShell
                className="min-h-0 flex-1"
                activeTab="viewer"
                footer="Last parse duration: 7ms"
              >
                <DemoJSONTree data={DEMO_API_RESPONSE} autoExpand />
              </AppWorkspaceShell>
            ) : null}

            {chapter.id === "ai" ? (
              <AppWorkspaceShell
                activeTab="text"
                fixing={false}
                footer="JSON fixed successfully by AI!"
              >
                <div className="grid h-full min-h-0 grid-cols-2">
                  <div className="flex min-h-0 flex-col border-r border-gray-200 dark:border-dark-border">
                    <div className="shrink-0 border-b border-red-200 bg-red-50 px-2 py-1 text-[10px] font-semibold text-red-800 dark:border-red-900 dark:bg-red-900/20 dark:text-red-200">
                      Before
                    </div>
                    <div className="min-h-0 flex-1">
                      <DemoTextEditor
                        value={BROKEN_JSON}
                        readOnly
                        errorLine={3}
                        className="h-full"
                      />
                    </div>
                  </div>
                  <div className="flex min-h-0 flex-col">
                    <div className="shrink-0 border-b border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-900/20 dark:text-emerald-200">
                      After AI repair
                    </div>
                    <div className="min-h-0 flex-1">
                      <DemoTextEditor
                        value={FIXED_JSON}
                        readOnly
                        className="h-full"
                      />
                    </div>
                  </div>
                </div>
              </AppWorkspaceShell>
            ) : null}

            <div className="border-t border-gray-200 bg-surface p-3 dark:border-dark-border dark:bg-dark-surface">
              <Link
                href={chapter.href}
                className="press inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/85 transition-colors"
              >
                {chapter.cta}
                <ArrowUpRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureDemoChapter;
