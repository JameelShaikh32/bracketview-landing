import { toolPages } from "@/app/data/toolPages";
import ToolLandingPage from "@/components/pages/ToolLandingPage";
import { createPageMetadata } from "@/lib/seo";

const page = toolPages["jwt-decoder"];

export const metadata = createPageMetadata({
    path: "/jwt-decoder",
    title: page.metaTitle,
    description: page.metaDescription,
});

export default function JwtDecoderPage() {
    return <ToolLandingPage page={page} />;
}
