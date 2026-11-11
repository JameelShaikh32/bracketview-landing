import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary/85",
  secondary:
    "border border-line bg-surface text-foreground hover:border-foreground/30",
  ghost:
    "bg-transparent text-muted-foreground hover:bg-subtle hover:text-foreground",
};

type ButtonProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  href?: string;
  external?: boolean;
} & Omit<ComponentProps<"button">, "className">;

const base =
  "press inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors";

const Button = ({
  variant = "primary",
  children,
  className = "",
  href,
  external,
  ...props
}: ButtonProps) => {
  const classes = `${base} ${variantClasses[variant]} ${className}`;
  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
