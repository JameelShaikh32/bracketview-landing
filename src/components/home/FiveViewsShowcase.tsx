import Tabs, { type TabItem } from "@/components/ui/Tabs";
import Card from "@/components/ui/Card";

const showcaseTabs: TabItem[] = [
    {
        id: "node",
        label: "Node",
        badge: "Free",
        content: (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                    <h3 className="font-display text-2xl font-semibold text-primary">
                        Object cards, connected clearly
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                        Inspect nested objects as scannable cards with keys,
                        types, and counts side by side. Ideal for API responses
                        with deep hierarchies where raw brackets slow you down.
                    </p>
                    <p className="mt-4 font-mono text-xs text-accent-ink">
                        Included in Free · Dual mode supported
                    </p>
                </div>
                <div className="lg:col-span-7">
                    <div className="grid grid-cols-1 gap-3 rounded-xl border border-border-subtle bg-subtle p-4 sm:grid-cols-2">
                        <Card padding="sm">
                            <div className="flex items-center justify-between border-b border-border-subtle pb-2 font-mono text-xs">
                                <span className="font-semibold text-primary">
                                    $.order
                                </span>
                                <span className="text-secondary">4 keys</span>
                            </div>
                            <dl className="mt-3 space-y-1.5 font-mono text-xs">
                                <div className="flex justify-between gap-2">
                                    <dt className="text-syntax-key">id</dt>
                                    <dd className="text-syntax-string">
                                        &quot;ord_91a2&quot;
                                    </dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <dt className="text-syntax-key">total</dt>
                                    <dd className="text-syntax-number">2700</dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <dt className="text-syntax-key">currency</dt>
                                    <dd className="text-syntax-string">
                                        &quot;USD&quot;
                                    </dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <dt className="text-syntax-key">coupon</dt>
                                    <dd className="text-syntax-null">null</dd>
                                </div>
                            </dl>
                        </Card>
                        <Card padding="sm">
                            <div className="flex items-center justify-between border-b border-border-subtle pb-2 font-mono text-xs">
                                <span className="font-semibold text-primary">
                                    $.order.customer
                                </span>
                                <span className="text-secondary">3 keys</span>
                            </div>
                            <dl className="mt-3 space-y-1.5 font-mono text-xs">
                                <div className="flex justify-between gap-2">
                                    <dt className="text-syntax-key">plan</dt>
                                    <dd className="text-syntax-string">
                                        &quot;yearly&quot;
                                    </dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <dt className="text-syntax-key">seats</dt>
                                    <dd className="text-syntax-number">1</dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <dt className="text-syntax-key">region</dt>
                                    <dd className="text-syntax-string">
                                        &quot;bom1&quot;
                                    </dd>
                                </div>
                            </dl>
                        </Card>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: "table",
        label: "Table",
        badge: "Free",
        content: (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                    <h3 className="font-display text-2xl font-semibold text-primary">
                        Nested arrays as clean tables
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                        Turn arrays of objects into spreadsheet-style rows and
                        columns without exporting to CSV first. Spot missing
                        fields, compare values, and drill into nested cells.
                    </p>
                    <p className="mt-4 font-mono text-xs text-accent-ink">
                        Included in Free · Works on nested arrays
                    </p>
                </div>
                <div className="lg:col-span-7">
                    <div className="overflow-x-auto rounded-xl border border-border-subtle bg-surface">
                        <table className="w-full border-collapse text-left font-mono text-xs">
                            <thead>
                                <tr className="border-b border-border-subtle bg-subtle text-secondary">
                                    <th className="px-3.5 py-2.5 font-medium">
                                        endpoint
                                    </th>
                                    <th className="px-3.5 py-2.5 font-medium">
                                        status
                                    </th>
                                    <th className="px-3.5 py-2.5 font-medium">
                                        latency_ms
                                    </th>
                                    <th className="px-3.5 py-2.5 font-medium">
                                        cached
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border-subtle">
                                <tr>
                                    <td className="px-3.5 py-2.5 text-syntax-string">
                                        /v2/events
                                    </td>
                                    <td className="px-3.5 py-2.5 text-syntax-number">
                                        200
                                    </td>
                                    <td className="px-3.5 py-2.5 text-syntax-number">
                                        14
                                    </td>
                                    <td className="px-3.5 py-2.5 text-syntax-key">
                                        true
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-3.5 py-2.5 text-syntax-string">
                                        /v2/webhooks
                                    </td>
                                    <td className="px-3.5 py-2.5 text-syntax-number">
                                        201
                                    </td>
                                    <td className="px-3.5 py-2.5 text-syntax-number">
                                        28
                                    </td>
                                    <td className="px-3.5 py-2.5 text-syntax-null">
                                        false
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-3.5 py-2.5 text-syntax-string">
                                        /v2/schema
                                    </td>
                                    <td className="px-3.5 py-2.5 text-syntax-number">
                                        200
                                    </td>
                                    <td className="px-3.5 py-2.5 text-syntax-number">
                                        7
                                    </td>
                                    <td className="px-3.5 py-2.5 text-syntax-key">
                                        true
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: "tree",
        label: "Tree",
        content: (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                    <h3 className="font-display text-2xl font-semibold text-primary">
                        Collapsible tree with instant path copy
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                        Expand or collapse branches, search keys and values from
                        the tree toolbar, and copy exact JSONPath expressions
                        for any nested node in one click.
                    </p>
                    <p className="mt-4 font-mono text-xs text-accent-ink">
                        Search · Path copy · Expand / collapse all
                    </p>
                </div>
                <div className="lg:col-span-7">
                    <div className="rounded-xl border border-border-subtle bg-surface p-4 font-mono text-xs leading-6">
                        <div className="mb-3 flex items-center justify-between border-b border-border-subtle pb-2 text-secondary">
                            <span>Search: &quot;token&quot;</span>
                            <span className="text-accent-ink">2 matches</span>
                        </div>
                        <div className="space-y-1">
                            <div>
                                <span className="text-muted">▾ </span>
                                <span className="text-syntax-key">auth</span>
                                <span className="text-secondary"> {"{3}"}</span>
                            </div>
                            <div className="pl-5">
                                <span className="text-syntax-key">issuer</span>
                                <span className="text-secondary">: </span>
                                <span className="text-syntax-string">
                                    &quot;https://api.example.com&quot;
                                </span>
                            </div>
                            <div className="rounded bg-accent-soft px-2 py-0.5 pl-5">
                                <span className="text-syntax-key">
                                    tokenTtl
                                </span>
                                <span className="text-secondary">: </span>
                                <span className="text-syntax-number">3600</span>
                            </div>
                            <div className="rounded bg-accent-soft px-2 py-0.5 pl-5">
                                <span className="text-syntax-key">
                                    tokenType
                                </span>
                                <span className="text-secondary">: </span>
                                <span className="text-syntax-string">
                                    &quot;Bearer&quot;
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: "ai-fix",
        label: "AI Fix",
        content: (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                    <h3 className="font-display text-2xl font-semibold text-primary">
                        Repair malformed JSON when standard parsers fail
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                        Fix trailing commas, unquoted keys, broken escapes, and
                        truncated log payloads — only when you explicitly choose
                        to run AI repair.
                    </p>
                    <p className="mt-4 font-mono text-xs text-accent-ink">
                        Opt-in only · 15 free actions/mo · Unlimited on Pro
                    </p>
                </div>
                <div className="lg:col-span-7">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-border-subtle bg-subtle p-4 font-mono text-xs leading-6">
                            <p className="mb-2 text-[11px] uppercase tracking-wider text-secondary">
                                Broken input
                            </p>
                            <pre className="m-0 overflow-x-auto text-secondary">
                                {`{\n  user: 'alex',\n  retries: 3,\n  // trailing comma\n}`}
                            </pre>
                        </div>
                        <div className="rounded-xl border border-accent-border bg-accent-soft p-4 font-mono text-xs leading-6">
                            <p className="mb-2 text-[11px] uppercase tracking-wider text-accent-ink">
                                Valid output
                            </p>
                            <pre className="m-0 overflow-x-auto text-primary">
                                {`{\n  "user": "alex",\n  "retries": 3\n}`}
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
];

export default function FiveViewsShowcase() {
    return (
        <Tabs
            items={showcaseTabs}
            defaultTabId="node"
            ariaLabel="BracketView workspace views"
        />
    );
}
