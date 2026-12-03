type EyebrowProps = {
    number?: string;
    label: string;
    className?: string;
};

export default function Eyebrow({
    number,
    label,
    className = "",
}: EyebrowProps) {
    return (
        <p
            className={`font-mono text-xs uppercase tracking-[0.14em] text-secondary ${className}`.trim()}
        >
            {number ? (
                <>
                    <span className="text-accent">{number}</span>
                    <span className="mx-1.5 text-muted" aria-hidden="true">
                        /
                    </span>
                </>
            ) : null}
            <span>{label}</span>
        </p>
    );
}
