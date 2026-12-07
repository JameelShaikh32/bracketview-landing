"use client";

/**
 * Button: pill, ebrandz sizing (14px / 600, 53px tall).
 *
 * Animation ownership:
 *  - Motion: hover lift (-2px) and tap press (scale .97) on the button itself.
 *  - CSS only: colour fill, outline "orange fill sweep" (.btn-sweep) and the
 *    arrow nudge (.arrow-nudge). No GSAP touches buttons directly; GSAP only
 *    reveals the wrapper around them (data-gsap).
 */

import { motion } from "motion/react";
import Link from "next/link";
import type {
    AnchorHTMLAttributes,
    ButtonHTMLAttributes,
    ReactNode,
} from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

type SharedProps = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    arrow?: boolean;
    className?: string;
    children: ReactNode;
};

// Handlers that clash between React DOM props and Motion props.
type MotionClash =
    | "onDrag"
    | "onDragStart"
    | "onDragEnd"
    | "onAnimationStart"
    | "onAnimationEnd"
    | "style";

type LinkButtonProps = SharedProps &
    Omit<
        AnchorHTMLAttributes<HTMLAnchorElement>,
        "className" | "children" | MotionClash
    > & {
        href: string;
        external?: boolean;
    };

type NativeButtonProps = SharedProps &
    Omit<
        ButtonHTMLAttributes<HTMLButtonElement>,
        "className" | "children" | MotionClash
    > & {
        href?: undefined;
    };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
    primary:
        "bg-accent-solid text-on-accent border border-accent-solid hover:bg-accent-hover hover:border-accent-hover hover:shadow-lift active:bg-accent-active",
    secondary:
        "btn-sweep bg-transparent text-primary border border-border-strong",
    ghost: "bg-transparent text-secondary border border-transparent hover:text-accent-ink hover:bg-subtle",
};

const sizeStyles: Record<ButtonSize, string> = {
    sm: "min-h-11 px-[19px] py-[11px]",
    md: "min-h-[53px] px-[23px] py-[14px]",
    lg: "min-h-14 px-7 py-4",
};

const baseStyles =
    "group inline-flex items-center justify-center gap-5 rounded-full text-btn cursor-pointer transition-[background-color,border-color,color,box-shadow] duration-300 ease-out-soft disabled:opacity-50 disabled:pointer-events-none";

const MotionLink = motion.create(Link);

const hoverMotion = { y: -2 };
const tapMotion = { scale: 0.97, y: 0 };
const springy = { type: "spring" as const, stiffness: 420, damping: 28 };

const ArrowGlyph = () => (
    <span aria-hidden="true" className="arrow-nudge text-xl leading-none">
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

    const classes =
        `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`.trim();

    if ("href" in props && props.href !== undefined) {
        const { href, external, target, rel, ...anchorProps } =
            rest as Omit<LinkButtonProps, keyof SharedProps>;
        const isExternal = external ?? href.startsWith("http");

        return (
            <MotionLink
                href={href}
                whileHover={hoverMotion}
                whileTap={tapMotion}
                transition={springy}
                className={classes}
                {...(isExternal
                    ? {
                          target: target ?? "_blank",
                          rel: rel ?? "noopener noreferrer",
                      }
                    : { target, rel })}
                {...anchorProps}
            >
                <span>{children}</span>
                {arrow ? <ArrowGlyph /> : null}
            </MotionLink>
        );
    }

    const { type = "button", ...buttonProps } = rest as Omit<
        NativeButtonProps,
        keyof SharedProps
    >;

    return (
        <motion.button
            type={type}
            whileHover={hoverMotion}
            whileTap={tapMotion}
            transition={springy}
            className={classes}
            {...buttonProps}
        >
            <span>{children}</span>
            {arrow ? <ArrowGlyph /> : null}
        </motion.button>
    );
}
