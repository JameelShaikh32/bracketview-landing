import { HOMEPAGE_LEARN_COMPARISON } from "@/app/data/jsonToolComparison";
import JsonToolComparisonTable from "@/components/JsonToolComparisonTable";
import Reveal from "@/components/motion/Reveal";
import Link from "next/link";

const ComparisonTable = () => {
  return (
    <section
      id="comparison"
      aria-label="BracketView compared to JSONLint, JSON Editor Online, and JSONCrack"
      className="relative w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-10 text-center">
            <span className="inline-block eyebrow">Comparison</span>
            <h2 className="mx-auto mt-5 max-w-5xl text-3xl font-semibold sm:text-4xl md:text-5xl leading-[1.2] tracking-[-0.03em]">
              How BracketView compares to JSONLint, JSON Editor Online, and
              JSONCrack
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Incumbents win on a single job: lint, classic tree edit, or a
              graph map. BracketView is a free online JSON viewer that keeps
              those jobs next to query, diff, schema, and an ad-free workspace.{" "}
              <Link href="/learn/best-json-viewer" className="font-medium link">
                See the full roundup
              </Link>
              .
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="p-4 sm:p-6 rounded-2xl border border-line bg-surface">
            <JsonToolComparisonTable
              columns={HOMEPAGE_LEARN_COMPARISON.columns}
              rows={HOMEPAGE_LEARN_COMPARISON.rows}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ComparisonTable;
