import Eyebrow from "./Eyebrow";

type SectionHeadingProps = {
    eyebrowNumber?: string;
    eyebrowLabel?: string;
    title: string;
    accentWord?: string;
    afterAccent?: string;
    description?: string;
    as?: "h1" | "h2" | "h3";
    align?: "left" | "center";
    id?: string;
    className?: string;
};

// ebrandz hierarchy: hero (home h1 only) > h2 (section / inner-page h1) > h3 (card),
// fluid via tokens.
const headingSize = {
    h1: "text-h2",
    h2: "text-h2",
    h3: "text-h3",
} as const;

export default function SectionHeading({
    eyebrowNumber,
    eyebrowLabel,
    title,
    accentWord,
    afterAccent,
    description,
    as = "h2",
    align = "left",
    id,
    className = "",
}: SectionHeadingProps) {
    const HeadingTag = as;
    const alignClasses =
        align === "center" ? "mx-auto text-center items-center" : "text-left";

    return (
        <div className={`flex flex-col gap-4 ${alignClasses} ${className}`.trim()}>
            {eyebrowLabel ? (
                <Eyebrow number={eyebrowNumber} label={eyebrowLabel} />
            ) : null}
            <HeadingTag
                id={id}
                className={`font-display text-primary ${headingSize[as]}`}
            >
                {title}
                {accentWord ? (
                    <>
                        {" "}
                        <span className="text-accent-ink">{accentWord}</span>
                    </>
                ) : null}
                {afterAccent ? <> {afterAccent}</> : null}
            </HeadingTag>
            {description ? (
                <p
                    className={`max-w-2xl text-lead text-secondary ${
                        align === "center" ? "mx-auto" : ""
                    }`}
                >
                    {description}
                </p>
            ) : null}
        </div>
    );
}
