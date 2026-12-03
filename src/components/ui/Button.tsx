import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

type SharedProps = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    arrow?: boolean;
    className?: string;
    children: ReactNode;
};

type LinkButtonProps = SharedProps &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
        href: string;
        external?: boolean;
    };

type NativeButtonProps = SharedProps &
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
        href?: undefined;
    };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
    primary:
        "bg-accent text-white border border-transparent hover:bg-accent-hover active:bg-accent-active",
    secondary:
        "bg-transparent text-primary border border-border-strong hover:border-accent hover:text-accent",
    ghost:
        "bg-transparent text-secondary border border-transparent hover:text-accent hover:bg-subtle",
};

const sizeStyles: Record<ButtonSize, string> = {
    sm: "min-h-9 px-4 py-1.5 text-xs",
    md: "min-h-11 px-5 py-2.5 text-sm",
    lg: "min-h-12 px-6 py-3 text-sm sm:text-base",
};

const baseStyles =
    "group inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none";

const ArrowGlyph = () => (
    <span
        aria-hidden="true"
        className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
        ↗
    </span>
);

export default function Button(props: ButtonProps) {
    const {
        variant = "primary",
        size = "md",
        arrow = false,
        className = "",
        children,
        ...rest
    } = props;

    const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`.trim();

    if ("href" in props && props.href !== undefined) {
        const { href, external, target, rel, ...anchorProps } =
            rest as Omit<LinkButtonProps, keyof SharedProps>;
        const isExternal = external ?? href.startsWith("http");

        if (isExternal) {
            return (
                <a
                    href={href}
                    target={target ?? "_blank"}
                    rel={rel ?? "noopener noreferrer"}
                    className={classes}
                    {...anchorProps}
                >
                    <span>{children}</span>
                    {arrow ? <ArrowGlyph /> : null}
                </a>
            );
        }

        return (
            <Link href={href} className={classes} {...anchorProps}>
                <span>{children}</span>
                {arrow ? <ArrowGlyph /> : null}
            </Link>
        );
    }

    const { type = "button", ...buttonProps } = rest as Omit<
        NativeButtonProps,
        keyof SharedProps
    >;

    return (
        <button type={type} className={classes} {...buttonProps}>
            <span>{children}</span>
            {arrow ? <ArrowGlyph /> : null}
        </button>
    );
}
