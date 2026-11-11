import Reveal from "@/components/motion/Reveal";
import StaggerGroup from "@/components/motion/StaggerGroup";
import Link from "next/link";

const benefits = [
  {
    title: "Five ways to look at JSON",
    description:
      "Text, tree, graph, node cards, and a nested table. Dual mode keeps the editor on the left and Tree, Graph, Node, or Table on the right. Stats and JQ sit beside those views. All free.",
  },
  {
    title: "Nine UI languages",
    description:
      "Switch the workspace in Workspace settings (header gear): English, 简体中文, 日本語, 한국어, Português (Brasil), Spanish, French, German, Russian.",
  },
  {
    title: "Format and validate",
    description:
      "Beautify or minify JSON and catch syntax errors with line and column feedback as you type.",
  },
  {
    title: "Search nested data",
    description:
      "Find keys and values inside large documents, then jump to the matching node. Tree search sits on the tree toolbar.",
  },
  {
    title: "Compare JSON documents",
    description:
      "Diff two payloads side by side to spot structural and value changes in API responses.",
  },
  {
    title: "Browser-first privacy",
    description:
      "Core tools stay local. Optional AI, snapshots, and webhooks are explicit choices — not silent uploads.",
  },
] as const;

const CoreBenefits = () => {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="relative w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="eyebrow">
            Core benefits
          </span>
          <h2
            id="benefits-heading"
            className="mt-5 max-w-3xl text-3xl font-semibold text-foreground sm:text-4xl md:text-5xl leading-[1.1] tracking-[-0.03em]"
          >
            View, format, validate, query, and compare JSON
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            A clean browser-based workspace built for API debugging, configs, and
            nested payloads — five views, nine languages, without making AI the
            product.
          </p>
        </Reveal>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              className="h-full bg-surface p-6 sm:p-8"
            >
              <h3 className="text-lg font-semibold">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {benefit.description}
              </p>
            </article>
          ))}
        </StaggerGroup>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Need a specific tool?{" "}
          <Link
            href="/json-viewer"
            className="font-medium link"
          >
            JSON viewer
          </Link>
          ,{" "}
          <Link
            href="/json-formatter"
            className="font-medium link"
          >
            formatter
          </Link>
          ,{" "}
          <Link
            href="/json-validator"
            className="font-medium link"
          >
            validator
          </Link>
          , or{" "}
          <Link
            href="/json-diff"
            className="font-medium link"
          >
            JSON diff
          </Link>
          .
        </p>
      </div>
    </section>
  );
};

export default CoreBenefits;
