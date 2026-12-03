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
    const headingSize =
        as === "h1"
            ? "text-[clamp(2.5rem,4.25vw,4.25rem)] leading-[1.03]"
            : as === "h2"
              ? "text-[clamp(2rem,3.35vw,2.875rem)] leading-[1.08]"
              : "text-[1.25rem] sm:text-[1.3125rem] leading-[1.25]";

    return (
        <div className={`flex flex-col gap-3 ${alignClasses} ${className}`.trim()}>
            {eyebrowLabel ? (
                <Eyebrow number={eyebrowNumber} label={eyebrowLabel} />
            ) : null}
            <HeadingTag
                id={id}
                className={`font-display font-semibold tracking-[-0.03em] text-primary ${headingSize}`}
            >
                {title}
                {accentWord ? (
                    <>
                        {" "}
                        <span className="italic font-medium text-accent">
                            {accentWord}
                        </span>
                    </>
                ) : null}
                {afterAccent ? <> {afterAccent}</> : null}
            </HeadingTag>
            {description ? (
                <p
                    className={`max-w-2xl text-[1.0625rem] leading-relaxed text-secondary sm:text-[1.125rem] ${
                        align === "center" ? "mx-auto" : ""
                    }`}
                >
                    {description}
                </p>
            ) : null}
        </div>
    );
}
