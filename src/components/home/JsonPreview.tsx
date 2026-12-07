"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

type TabId = "tree" | "graph" | "node" | "table" | "text" | "stats" | "jq";

const WORKSPACE_TABS: ReadonlyArray<{
    id: TabId;
    label: string;
    status: string;
}> = [
    { id: "tree", label: "Tree", status: "Nodes: 10 · Depth: 3 · parsed in 7ms" },
    { id: "graph", label: "Graph", status: "3 nodes · 2 edges · Graph layout" },
    { id: "node", label: "Node", status: "2 object cards · Node canvas" },
    { id: "table", label: "Table", status: "7 rows · 3 columns · Table view" },
    { id: "text", label: "Text", status: "11 lines · 214 B · formatted" },
    { id: "stats", label: "Stats", status: "10 nodes · 8 keys · 0 errors" },
    { id: "jq", label: "JQ", status: "Wasm jq · 5 results in 1.2ms" },
];

const CYCLE_MS = 3800;

function TreePanel() {
    return (
        <div className="space-y-1 font-mono text-xs leading-6 sm:text-[13px]">
            <div className="flex items-center gap-1.5">
                <span className="text-accent-ink" aria-hidden="true">▾</span>
                <span className="font-medium text-primary">root</span>
                <span className="rounded bg-subtle px-1.5 py-0.5 text-[10px] text-secondary">
                    {"{5}"}
                </span>
            </div>
            <div className="ml-2 space-y-1 border-l border-border-subtle pl-4">
                <div>
                    <span className="text-syntax-key">workspace</span>
                    <span className="text-secondary">: </span>
                    <span className="text-syntax-string">&quot;BracketView&quot;</span>
                </div>
                <div>
                    <span className="text-syntax-key">privacy</span>
                    <span className="text-secondary">: </span>
                    <span className="text-syntax-string">&quot;browser-first&quot;</span>
                </div>
                <div>
                    <span className="text-accent-ink" aria-hidden="true">▾ </span>
                    <span className="text-syntax-key">views</span>
                    <span className="ml-1.5 rounded bg-subtle px-1.5 py-0.5 text-[10px] text-secondary">
                        [5]
                    </span>
                    <div className="ml-2 mt-1 flex flex-wrap gap-1.5 border-l border-border-subtle pl-4">
                        {["tree", "graph", "node", "table", "text"].map((v) => (
                            <span
                                key={v}
                                className="rounded border border-border-subtle bg-subtle px-1.5 py-0.5 text-[11px] text-syntax-string"
                            >
                                &quot;{v}&quot;
                            </span>
                        ))}
                    </div>
                </div>
                <div>
                    <span className="text-syntax-key">languages</span>
                    <span className="text-secondary">: </span>
                    <span className="text-syntax-number">9</span>
                </div>
                <div>
                    <span className="text-accent-ink" aria-hidden="true">▾ </span>
                    <span className="text-syntax-key">metrics</span>
                    <span className="ml-1.5 rounded bg-subtle px-1.5 py-0.5 text-[10px] text-secondary">
                        {"{3}"}
                    </span>
                    <div className="ml-2 mt-1 space-y-0.5 border-l border-border-subtle pl-4">
                        <div>
                            <span className="text-syntax-key">nodes</span>
                            <span className="text-secondary">: </span>
                            <span className="text-syntax-number">10</span>
                        </div>
                        <div>
                            <span className="text-syntax-key">depth</span>
                            <span className="text-secondary">: </span>
                            <span className="text-syntax-number">3</span>
                        </div>
                        <div>
                            <span className="text-syntax-key">serverUpload</span>
                            <span className="text-secondary">: </span>
                            <span className="text-syntax-null">null</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function GraphPanel() {
    return (
        <div className="flex h-full items-center justify-center">
            <div className="grid w-full grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
                {/* Root Node */}
                <div className="rounded-lg border border-accent-border bg-accent-soft/50 p-3 font-mono text-xs">
                    <div className="mb-2 flex items-center justify-between border-b border-accent-border/60 pb-1.5">
                        <span className="font-semibold text-accent-ink">root</span>
                        <span className="text-[10px] text-secondary">object</span>
                    </div>
                    <div className="space-y-1 text-[11px]">
                        <div>
                            <span className="text-syntax-key">workspace</span>:{" "}
                            <span className="text-syntax-string">&quot;BracketView&quot;</span>
                        </div>
                        <div>
                            <span className="text-syntax-key">privacy</span>:{" "}
                            <span className="text-syntax-string">&quot;browser-first&quot;</span>
                        </div>
                        <div>
                            <span className="text-syntax-key">languages</span>:{" "}
                            <span className="text-syntax-number">9</span>
                        </div>
                    </div>
                </div>

                {/* Connector SVG */}
                <svg
                    className="hidden h-36 w-12 shrink-0 text-border-strong sm:block"
                    viewBox="0 0 48 144"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M 0 72 C 24 72, 24 32, 48 32"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M 0 72 C 24 72, 24 112, 48 112"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                    <circle cx="3" cy="72" r="3" fill="var(--accent-primary)" />
                    <circle cx="45" cy="32" r="3" fill="var(--accent-primary)" />
                    <circle cx="45" cy="112" r="3" fill="var(--accent-primary)" />
                </svg>

                {/* Child Nodes */}
                <div className="space-y-3 font-mono text-xs">
                    <div className="rounded-lg border border-border-subtle bg-subtle p-3">
                        <div className="mb-1.5 flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-primary">views</span>
                            <span className="text-secondary">array [5]</span>
                        </div>
                        <p className="text-[11px] text-syntax-string">
                            &quot;tree&quot;, &quot;graph&quot;, &quot;node&quot;, &quot;table&quot;, &quot;text&quot;
                        </p>
                    </div>

                    <div className="rounded-lg border border-border-subtle bg-subtle p-3">
                        <div className="mb-1.5 flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-primary">metrics</span>
                            <span className="text-secondary">object {"{3}"}</span>
                        </div>
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
                            <span>
                                <span className="text-syntax-key">nodes</span>:{" "}
                                <span className="text-syntax-number">10</span>
                            </span>
                            <span>
                                <span className="text-syntax-key">depth</span>:{" "}
                                <span className="text-syntax-number">3</span>
                            </span>
                            <span>
                                <span className="text-syntax-key">serverUpload</span>:{" "}
                                <span className="text-syntax-null">null</span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function NodePanel() {
    return (
        <div className="grid h-full grid-cols-1 items-center gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border-subtle bg-subtle p-3.5 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-border-subtle pb-2">
                    <span className="font-semibold text-primary">$</span>
                    <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] text-accent-ink">
                        5 fields
                    </span>
                </div>
                <dl className="mt-2.5 space-y-1.5 text-[11px]">
                    <div className="flex justify-between gap-2">
                        <dt className="text-syntax-key">workspace</dt>
                        <dd className="text-syntax-string">&quot;BracketView&quot;</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                        <dt className="text-syntax-key">privacy</dt>
                        <dd className="text-syntax-string">&quot;browser-first&quot;</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                        <dt className="text-syntax-key">views</dt>
                        <dd className="text-secondary">[5 items]</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                        <dt className="text-syntax-key">languages</dt>
                        <dd className="text-syntax-number">9</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                        <dt className="text-syntax-key">metrics</dt>
                        <dd className="text-accent-ink">{"{3}"} →</dd>
                    </div>
                </dl>
            </div>

            <div className="rounded-lg border border-accent-border bg-accent-soft/40 p-3.5 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-accent-border/60 pb-2">
                    <span className="font-semibold text-primary">$.metrics</span>
                    <span className="rounded-full border border-accent-border bg-surface px-2 py-0.5 text-[10px] text-accent-ink">
                        3 fields
                    </span>
                </div>
                <dl className="mt-2.5 space-y-1.5 text-[11px]">
                    <div className="flex justify-between gap-2">
                        <dt className="text-syntax-key">nodes</dt>
                        <dd className="text-syntax-number">10</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                        <dt className="text-syntax-key">depth</dt>
                        <dd className="text-syntax-number">3</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                        <dt className="text-syntax-key">serverUpload</dt>
                        <dd className="text-syntax-null">null</dd>
                    </div>
                </dl>
            </div>
        </div>
    );
}

function TablePanel() {
    const rows = [
        { key: "workspace", type: "string", val: '"BracketView"', tone: "text-syntax-string" },
        { key: "privacy", type: "string", val: '"browser-first"', tone: "text-syntax-string" },
        { key: "views", type: "array[5]", val: '["tree", "graph", ...]', tone: "text-syntax-string" },
        { key: "languages", type: "number", val: "9", tone: "text-syntax-number" },
        { key: "metrics.nodes", type: "number", val: "10", tone: "text-syntax-number" },
        { key: "metrics.depth", type: "number", val: "3", tone: "text-syntax-number" },
        { key: "metrics.serverUpload", type: "null", val: "null", tone: "text-syntax-null" },
    ];

    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left font-mono text-xs">
                <thead>
                    <tr className="border-b border-border-subtle text-[11px] text-secondary">
                        <th className="pb-2 pr-3 font-medium">Key</th>
                        <th className="pb-2 pr-3 font-medium">Type</th>
                        <th className="pb-2 font-medium">Value</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle/70 text-[11px] sm:text-xs">
                    {rows.map((row) => (
                        <tr key={row.key}>
                            <td className="py-1.5 pr-3 text-syntax-key">{row.key}</td>
                            <td className="py-1.5 pr-3 text-secondary">{row.type}</td>
                            <td className={`py-1.5 ${row.tone}`}>{row.val}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function TextPanel() {
    return (
        <pre className="m-0 overflow-x-auto font-mono text-xs leading-6 sm:text-[13px]">
            <code>
                <span className="text-muted">1 </span>
                <span className="text-secondary">{"{"}</span>
                {"\n"}
                <span className="text-muted">2 </span>
                {"  "}
                <span className="text-syntax-key">&quot;workspace&quot;</span>
                <span className="text-secondary">: </span>
                <span className="text-syntax-string">&quot;BracketView&quot;</span>
                <span className="text-secondary">,</span>
                {"\n"}
                <span className="text-muted">3 </span>
                {"  "}
                <span className="text-syntax-key">&quot;privacy&quot;</span>
                <span className="text-secondary">: </span>
                <span className="text-syntax-string">&quot;browser-first&quot;</span>
                <span className="text-secondary">,</span>
                {"\n"}
                <span className="text-muted">4 </span>
                {"  "}
                <span className="text-syntax-key">&quot;views&quot;</span>
                <span className="text-secondary">: [</span>
                <span className="text-syntax-string">&quot;tree&quot;</span>
                <span className="text-secondary">, </span>
                <span className="text-syntax-string">&quot;graph&quot;</span>
                <span className="text-secondary">, </span>
                <span className="text-syntax-string">&quot;node&quot;</span>
                <span className="text-secondary">, </span>
                <span className="text-syntax-string">&quot;table&quot;</span>
                <span className="text-secondary">, </span>
                <span className="text-syntax-string">&quot;text&quot;</span>
                <span className="text-secondary">],</span>
                {"\n"}
                <span className="text-muted">5 </span>
                {"  "}
                <span className="text-syntax-key">&quot;languages&quot;</span>
                <span className="text-secondary">: </span>
                <span className="text-syntax-number">9</span>
                <span className="text-secondary">,</span>
                {"\n"}
                <span className="text-muted">6 </span>
                {"  "}
                <span className="text-syntax-key">&quot;metrics&quot;</span>
                <span className="text-secondary">: {"{"}</span>
                {"\n"}
                <span className="text-muted">7 </span>
                {"    "}
                <span className="text-syntax-key">&quot;nodes&quot;</span>
                <span className="text-secondary">: </span>
                <span className="text-syntax-number">10</span>
                <span className="text-secondary">,</span>
                {"\n"}
                <span className="text-muted">8 </span>
                {"    "}
                <span className="text-syntax-key">&quot;depth&quot;</span>
                <span className="text-secondary">: </span>
                <span className="text-syntax-number">3</span>
                <span className="text-secondary">,</span>
                {"\n"}
                <span className="text-muted">9 </span>
                {"    "}
                <span className="text-syntax-key">&quot;serverUpload&quot;</span>
                <span className="text-secondary">: </span>
                <span className="text-syntax-null">null</span>
                {"\n"}
                <span className="text-muted">10</span>
                {"  "}
                <span className="text-secondary">{"}"}</span>
                {"\n"}
                <span className="text-muted">11</span>
                <span className="text-secondary">{"}"}</span>
            </code>
        </pre>
    );
}

function StatsPanel() {
    const breakdown = [
        { label: "Strings", count: 7, pct: "70%" },
        { label: "Numbers", count: 3, pct: "30%" },
        { label: "Null", count: 1, pct: "10%" },
    ];

    return (
        <div className="flex h-full flex-col justify-center gap-5 font-mono text-xs">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                    { label: "Nodes", value: "10" },
                    { label: "Depth", value: "3" },
                    { label: "Keys", value: "8" },
                    { label: "Size", value: "214 B" },
                ].map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-lg border border-border-subtle bg-subtle p-3"
                    >
                        <p className="text-[10px] uppercase tracking-wider text-secondary">
                            {stat.label}
                        </p>
                        <p className="mt-1 font-display text-lg font-semibold text-primary">
                            {stat.value}
                        </p>
                    </div>
                ))}
            </div>

            <div className="space-y-2.5">
                <p className="text-[11px] uppercase tracking-wider text-secondary">
                    Value distribution
                </p>
                {breakdown.map((item) => (
                    <div key={item.label} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                            <span className="text-primary">{item.label}</span>
                            <span className="text-secondary">{item.count}</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                            <div
                                className="h-full rounded-full bg-accent"
                                style={{ width: item.pct }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function JqPanel() {
    return (
        <div className="flex h-full flex-col justify-between gap-3 font-mono text-xs">
            <div className="flex items-center gap-2 rounded-lg border border-accent-border bg-accent-soft/50 px-3 py-2">
                <span className="font-semibold text-accent-ink">jq</span>
                <span className="text-primary">
                    .views | map(ascii_upcase)
                </span>
            </div>

            <div className="flex-1 rounded-lg border border-border-subtle bg-subtle p-3.5 leading-6">
                <p className="mb-1.5 text-[10px] uppercase tracking-wider text-secondary">
                    Output · 5 matches
                </p>
                <pre className="m-0 overflow-x-auto text-xs">
                    <code>
                        <span className="text-secondary">[</span>
                        {"\n"}
                        {"  "}
                        <span className="text-syntax-string">&quot;TREE&quot;</span>
                        <span className="text-secondary">,</span>
                        {"\n"}
                        {"  "}
                        <span className="text-syntax-string">&quot;GRAPH&quot;</span>
                        <span className="text-secondary">,</span>
                        {"\n"}
                        {"  "}
                        <span className="text-syntax-string">&quot;NODE&quot;</span>
                        <span className="text-secondary">,</span>
                        {"\n"}
                        {"  "}
                        <span className="text-syntax-string">&quot;TABLE&quot;</span>
                        <span className="text-secondary">,</span>
                        {"\n"}
                        {"  "}
                        <span className="text-syntax-string">&quot;TEXT&quot;</span>
                        {"\n"}
                        <span className="text-secondary">]</span>
                    </code>
                </pre>
            </div>
        </div>
    );
}

export default function JsonPreview() {
    const baseId = useId();
    const [activeIndex, setActiveIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const activeTab = WORKSPACE_TABS[activeIndex];

    useEffect(() => {
        if (paused) return;
        if (
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        const timer = window.setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % WORKSPACE_TABS.length);
        }, CYCLE_MS);

        return () => window.clearInterval(timer);
    }, [paused, activeIndex]);

    const handleKeyDown = useCallback(
        (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
            let nextIndex = index;
            if (event.key === "ArrowRight") {
                nextIndex = (index + 1) % WORKSPACE_TABS.length;
            } else if (event.key === "ArrowLeft") {
                nextIndex =
                    (index - 1 + WORKSPACE_TABS.length) % WORKSPACE_TABS.length;
            } else if (event.key === "Home") {
                nextIndex = 0;
            } else if (event.key === "End") {
                nextIndex = WORKSPACE_TABS.length - 1;
            } else {
                return;
            }

            event.preventDefault();
            setActiveIndex(nextIndex);
            tabRefs.current[nextIndex]?.focus();
        },
        [],
    );

    return (
        <div
            aria-label="BracketView workspace preview"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setPaused(false);
                }
            }}
            className="overflow-hidden rounded-xl border border-border-subtle bg-surface"
        >
            {/* Window Chrome + Interactive Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-subtle px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full border border-border-strong bg-canvas" />
                    <span className="size-2.5 rounded-full border border-border-strong bg-canvas" />
                    <span className="size-2.5 rounded-full border border-border-strong bg-canvas" />
                </div>

                <div
                    role="tablist"
                    aria-label="Workspace views"
                    className="flex flex-wrap items-center gap-1 font-mono text-[11px]"
                >
                    {WORKSPACE_TABS.map((tab, index) => {
                        const isSelected = index === activeIndex;
                        return (
                            <button
                                key={tab.id}
                                ref={(el) => {
                                    tabRefs.current[index] = el;
                                }}
                                id={`${baseId}-tab-${tab.id}`}
                                type="button"
                                role="tab"
                                aria-selected={isSelected}
                                aria-controls={`${baseId}-panel`}
                                tabIndex={isSelected ? 0 : -1}
                                onClick={() => setActiveIndex(index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                className={`relative rounded-md border px-2 py-1 transition-colors cursor-pointer ${
                                    isSelected
                                        ? "border-transparent font-medium text-accent-ink"
                                        : "border-transparent text-secondary hover:text-primary"
                                }`}
                            >
                                {isSelected ? (
                                    <motion.span
                                        layoutId={`${baseId}-tab-pill`}
                                        transition={{
                                            type: "spring",
                                            stiffness: 440,
                                            damping: 32,
                                        }}
                                        className="absolute inset-0 rounded-md border border-accent-border bg-accent-soft"
                                        aria-hidden="true"
                                    />
                                ) : null}
                                <span className="relative z-10">
                                    {tab.label}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Subtle Auto-Cycle Progress Line */}
            <div
                className="h-0.5 w-full bg-border-subtle/50"
                aria-hidden="true"
            >
                {!paused ? (
                    <div
                        key={activeTab.id}
                        className="bv-progress-bar h-full w-full bg-accent"
                    />
                ) : (
                    <div className="h-full w-full bg-accent/35" />
                )}
            </div>

            {/* Fixed-height Viewport (Zero CLS) */}
            <div
                id={`${baseId}-panel`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-${activeTab.id}`}
                className="h-77.5 overflow-y-auto px-4 py-4 sm:h-76 sm:px-5"
            >
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={activeTab.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{
                            duration: 0.22,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full"
                    >
                        {activeTab.id === "tree" ? <TreePanel /> : null}
                        {activeTab.id === "graph" ? <GraphPanel /> : null}
                        {activeTab.id === "node" ? <NodePanel /> : null}
                        {activeTab.id === "table" ? <TablePanel /> : null}
                        {activeTab.id === "text" ? <TextPanel /> : null}
                        {activeTab.id === "stats" ? <StatsPanel /> : null}
                        {activeTab.id === "jq" ? <JqPanel /> : null}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle bg-subtle px-4 py-2 font-mono text-[11px] text-secondary">
                <span>{activeTab.status}</span>
                <span className="text-accent-ink">Valid JSON</span>
            </div>
        </div>
    );
}
