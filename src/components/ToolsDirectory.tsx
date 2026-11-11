import Reveal from "@/components/motion/Reveal";
import Link from "next/link";

const tools = [
  { href: "/json-viewer", label: "JSON Viewer" },
  { href: "/json-formatter", label: "JSON Formatter" },
  { href: "/json-validator", label: "JSON Validator" },
  { href: "/json-diff", label: "JSON Diff" },
  { href: "/jsonpath-query", label: "JSONPath Tester" },
  { href: "/jq-playground", label: "jq Playground" },
  { href: "/json-schema-validator", label: "JSON Schema Validator" },
  { href: "/json-type-generator", label: "JSON to TypeScript" },
  { href: "/ai-json-fixer", label: "AI JSON Fixer" },
  { href: "/jwt-decoder", label: "JWT Decoder" },
  { href: "/webhook-tester", label: "Webhook Tester" },
  { href: "/learn", label: "Learn guides" },
  { href: "/blog", label: "Blog" },
] as const;

const ToolsDirectory = () => {
  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="relative w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div>
            <h2
              id="tools-heading"
              className="max-w-3xl text-3xl font-semibold text-foreground sm:text-4xl leading-[1.1] tracking-[-0.03em]"
            >
              JSON viewer, formatter, and validator tools
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Dedicated landing pages for each workflow, plus learn guides and
              blog tutorials. Start with the viewer, then open the specialist
              tool you need.
            </p>
            <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool) => (
                <li key={tool.href}>
                  <Link
                    href={tool.href}
                    className="surface-card hover-lift group flex h-14 items-center justify-between px-5 text-sm font-medium text-foreground"
                  >
                    {tool.label}
                    <span
                      aria-hidden
                      className="text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-foreground"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ToolsDirectory;
