import { HOMEPAGE_LEARN_COMPARISON } from "@/app/data/jsonToolComparison";

type ComparisonTableProps = {
    columns?: string[];
    rows?: { feature: string; values: string[] }[];
    caption?: string;
};

function renderCellValue(value: string) {
    const normalized = value.trim().toLowerCase();
    if (normalized === "yes") {
        return (
            <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-accent">
                <span aria-hidden="true">✓</span>
                <span className="sr-only">Yes</span>
            </span>
        );
    }
    if (normalized === "no") {
        return (
            <span className="font-mono text-xs text-muted" aria-label="No">
                —
            </span>
        );
    }
    if (normalized.startsWith("yes ")) {
        const detail = value.slice(4);
        return (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-primary">
                <span className="text-accent" aria-hidden="true">
                    ✓
                </span>
                <span>{detail}</span>
            </span>
        );
    }
    return <span className="font-mono text-xs text-secondary">{value}</span>;
}

export default function ComparisonTable({
    columns = HOMEPAGE_LEARN_COMPARISON.columns,
    rows = HOMEPAGE_LEARN_COMPARISON.rows,
    caption = HOMEPAGE_LEARN_COMPARISON.caption,
}: ComparisonTableProps) {
    return (
        <div className="overflow-x-auto rounded-xl border border-border-subtle bg-surface">
            <table className="w-full min-w-160 border-collapse text-left text-sm">
                {caption ? <caption className="sr-only">{caption}</caption> : null}
                <thead>
                    <tr className="border-b border-border-subtle bg-subtle">
                        <th
                            scope="col"
                            className="sticky left-0 z-10 border-r border-border-subtle bg-subtle px-4 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-secondary sm:px-5"
                        >
                            Capability
                        </th>
                        {columns.map((col, idx) => (
                            <th
                                key={col}
                                scope="col"
                                className={`px-4 py-3.5 font-display text-sm font-semibold sm:px-5 ${
                                    idx === 0
                                        ? "bg-accent-soft text-accent"
                                        : "text-primary"
                                }`}
                            >
                                {col}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                    {rows.map((row) => (
                        <tr
                            key={row.feature}
                            className="transition-colors hover:bg-subtle/50"
                        >
                            <th
                                scope="row"
                                className="sticky left-0 z-10 border-r border-border-subtle bg-surface px-4 py-3 text-sm font-medium text-primary sm:px-5"
                            >
                                {row.feature}
                            </th>
                            {row.values.map((val, idx) => (
                                <td
                                    key={`${row.feature}-${idx}`}
                                    className={`px-4 py-3 sm:px-5 ${
                                        idx === 0 ? "bg-accent-soft/40" : ""
                                    }`}
                                >
                                    {renderCellValue(val)}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
