import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

const Badge = ({ children, className = "" }: BadgeProps) => (
  <span className={`eyebrow ${className}`}>{children}</span>
);

export default Badge;
