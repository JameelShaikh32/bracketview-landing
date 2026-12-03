import { refundPolicy } from "@/app/data/legal";
import LegalDocument from "@/components/pages/LegalDocument";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
    path: "/refund-policy",
    title: "Refund Policy | BracketView",
    description:
        "Refund policy for BracketView Pro subscriptions and Razorpay payments.",
});

export default function RefundPolicyPage() {
    return <LegalDocument {...refundPolicy} />;
}
