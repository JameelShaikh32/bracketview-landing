import { ArrowUpRight } from "lucide-react";

type AppTool = {
    label: string;
    url: string;
};

type BlogAppCtaProps = {
    tools: AppTool[];
};

const BlogAppCta = ({ tools }: BlogAppCtaProps) => {
    return (
        <section
            aria-label="Try in BracketView"
            className="mt-12 rounded-3xl bg-subtle p-6"
        >
            <h2 className="text-lg font-semibold">Try this in BracketView</h2>
            <p className="mt-2 text-sm text-muted-foreground">
                Open the BracketView workspace — core tools run in your browser.
            </p>
            <ul className="mt-4 flex flex-wrap gap-3">
                {tools.map((tool) => (
                    <li key={tool.label}>
                        <a
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/85 transition-colors"
                        >
                            {tool.label}
                            <ArrowUpRight size={14} aria-hidden />
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default BlogAppCta;
