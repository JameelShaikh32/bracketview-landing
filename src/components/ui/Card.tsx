import type { ReactNode } from "react";

type CardProps = {
    children: ReactNode;
    className?: string;
    variant?: "surface" | "subtle" | "accent";
    padding?: "none" | "sm" | "md" | "lg";
    as?: "div" | "article" | "section" | "li";
};

const variantClasses = {
    surface: "bg-surface border-border-subtle",
    subtle: "bg-subtle border-border-subtle",
    accent: "bg-accent-soft border-accent-border",
};

const paddingClasses = {
    none: "",
    sm: "p-4 sm:p-5",
    md: "p-6",
    lg: "p-6 sm:p-8",
};

export default function Card({
    children,
    className = "",
    variant = "surface",
    padding = "md",
    as = "div",
}: CardProps) {
    const Component = as;
    return (
        <Component
            className={`rounded-xl border transition-colors duration-200 ${variantClasses[variant]} ${paddingClasses[padding]} ${className}`.trim()}
        >
            {children}
        </Component>
    );
}
