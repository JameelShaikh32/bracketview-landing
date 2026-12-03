import { disclaimer } from "@/app/data/legal";
import LegalDocument from "@/components/pages/LegalDocument";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
    path: "/disclaimer",
    title: "Disclaimer | BracketView",
    description:
        "Legal disclaimer for BracketView — browser-based JSON viewer, formatter, validator, and AI-assisted developer tools.",
});

export default function DisclaimerPage() {
    return <LegalDocument {...disclaimer} />;
}
