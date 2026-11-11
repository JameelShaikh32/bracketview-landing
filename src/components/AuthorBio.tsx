import {
    founderBioSummary,
    founderName,
    founderTitle,
} from "@/app/data/founder";
import Link from "next/link";

type AuthorBioProps = {
    authorName?: string;
};

const AuthorBio = ({ authorName = founderName }: AuthorBioProps) => {
    return (
        <aside
            itemScope
            itemType="https://schema.org/Person"
            className="mt-12 p-6 sm:p-8 rounded-2xl border border-line bg-surface transition-colors hover:border-foreground/25"
            aria-label="About the author"
        >
            <h2 className="text-lg font-semibold">About the author</h2>
            <div className="mt-4">
                <span itemProp="name" className="block text-base font-semibold">
                    {authorName}
                </span>
                <span
                    itemProp="jobTitle"
                    className="mt-1 block text-sm text-muted-foreground"
                >
                    {founderTitle}
                </span>
                <p
                    itemProp="description"
                    className="mt-3 text-sm leading-relaxed text-muted-foreground"
                >
                    {founderBioSummary}
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm">
                    <Link
                        href="/about"
                        className="font-medium link"
                    >
                        Why I built BracketView
                    </Link>
                    <a
                        itemProp="sameAs"
                        href="https://www.linkedin.com/in/dev-jameel"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium link"
                    >
                        LinkedIn
                    </a>
                    <a
                        itemProp="sameAs"
                        href="https://medium.com/@dev-jameel"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium link"
                    >
                        Medium
                    </a>
                </div>
            </div>
        </aside>
    );
};

export default AuthorBio;
