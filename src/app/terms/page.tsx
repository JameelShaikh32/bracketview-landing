import { termsOfService } from "@/app/data/legal";
import LegalDocument from "@/components/pages/LegalDocument";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
    path: "/terms",
    title: "Terms of Service | BracketView",
    description:
        "Terms of Service for using BracketView — the online JSON viewer, formatter, validator, and developer workspace.",
});

export default function TermsPage() {
    return <LegalDocument {...termsOfService} />;
}
