"use client";

import CheckedIcon from "@/components/icons/checked-icon";
import CodeIcon from "@/components/icons/code-icon";
import GlobeIcon from "@/components/icons/globe-icon";
import MagnifierIcon from "@/components/icons/magnifier-icon";
import ShieldCheck from "@/components/icons/shield-check";
import Stack3Icon from "@/components/icons/stack-3-icon";
import type { AnimatedIconHandle } from "@/components/icons/types";
import { StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import { useRef, type ComponentType, type RefAttributes } from "react";

type IconComponent = ComponentType<
    { size?: number; className?: string } & RefAttributes<AnimatedIconHandle>
>;

type BenefitItem = {
    icon: IconComponent;
    title: string;
    description: string;
};

const CORE_BENEFITS: readonly BenefitItem[] = [
    {
        icon: Stack3Icon,
        title: "Five ways to look at JSON",
        description:
            "Text, tree, graph, node cards, and a nested table. Dual mode keeps the editor on the left and Tree, Graph, Node, or Table on the right. Stats and JQ sit beside those views. All free.",
    },
    {
        icon: GlobeIcon,
        title: "Nine UI languages",
        description:
            "Switch the workspace in Workspace settings (header gear): English, 简体中文, 日本語, 한국어, Português (Brasil), Spanish, French, German, Russian.",
    },
    {
        icon: CheckedIcon,
        title: "Format and validate",
        description:
            "Beautify or minify JSON and catch syntax errors with line and column feedback as you type.",
    },
    {
        icon: MagnifierIcon,
        title: "Search nested data",
        description:
            "Find keys and values inside large documents, then jump to the matching node. Tree search sits on the tree toolbar.",
    },
    {
        icon: CodeIcon,
        title: "Compare JSON documents",
        description:
            "Diff two payloads side by side to spot structural and value changes in API responses.",
    },
    {
        icon: ShieldCheck,
        title: "Browser-first privacy",
        description:
            "Core tools stay local. Optional AI, snapshots, and webhooks are explicit choices — not silent uploads.",
    },
];

function BenefitCard({ item }: { item: BenefitItem }) {
    const iconRef = useRef<AnimatedIconHandle>(null);
    const Icon = item.icon;

    return (
        <StaggerItem hoverLift className="h-full">
            <article
                onMouseEnter={() => iconRef.current?.startAnimation()}
                onMouseLeave={() => iconRef.current?.stopAnimation()}
                className="group flex h-full flex-col justify-between rounded-card border border-border-subtle bg-surface p-6 transition-colors duration-200 hover:border-accent-border sm:p-8"
            >
                <div>
                    <div className="inline-flex size-10 items-center justify-center rounded-lg border border-border-subtle bg-subtle text-primary transition-colors duration-200 group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent-ink">
                        <Icon ref={iconRef} size={20} />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-primary transition-colors group-hover:text-accent-ink">
                        {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                        {item.description}
                    </p>
                </div>
            </article>
        </StaggerItem>
    );
}

export default function CoreBenefitsGrid() {
    return (
        <StaggerGrid className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_BENEFITS.map((item) => (
                <BenefitCard key={item.title} item={item} />
            ))}
        </StaggerGrid>
    );
}
