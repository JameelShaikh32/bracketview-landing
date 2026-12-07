type EyebrowProps = {
    number?: string;
    label: string;
    className?: string;
};

/** ebrandz overline: small uppercase label, orange dot, optional "01 /" number. */
export default function Eyebrow({
    number,
    label,
    className = "",
}: EyebrowProps) {
    return (
        <p
            className={`flex items-center text-overline uppercase text-secondary ${className}`.trim()}
        >
            {number ? (
                <>
                    <span className="text-accent-ink">{number}</span>
                    <span className="mx-2 text-muted" aria-hidden="true">
                        /
                    </span>
                </>
            ) : (
                <span
                    aria-hidden="true"
                    className="mr-2.5 inline-block size-[7px] rounded-full bg-accent"
                />
            )}
            <span>{label}</span>
        </p>
    );
}
