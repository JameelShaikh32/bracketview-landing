import { cancellationPolicy } from "@/app/data/legal";
import LegalDocument from "@/components/pages/LegalDocument";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
    path: "/cancellation-policy",
    title: "Cancellation Policy | BracketView",
    description:
        "How to cancel a BracketView Pro subscription and what happens at the end of your billing period.",
});

export default function CancellationPolicyPage() {
    return <LegalDocument {...cancellationPolicy} />;
}
