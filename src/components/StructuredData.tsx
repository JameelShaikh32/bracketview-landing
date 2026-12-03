import { buildOrganizationSchema } from "@/lib/seo";
import JsonLd from "./seo/JsonLd";

export default function StructuredData() {
    return <JsonLd data={buildOrganizationSchema()} />;
}
