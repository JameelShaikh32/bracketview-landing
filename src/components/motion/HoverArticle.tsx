import type { ReactNode } from "react";

interface HoverArticleProps {
    children: ReactNode;
    className?: string;
}

/** Article wrapper with a CSS hover lift (see `.hover-lift` in globals.css). */
const HoverArticle = ({ children, className = "" }: HoverArticleProps) => {
    return <article className={`hover-lift ${className}`}>{children}</article>;
};

export default HoverArticle;
