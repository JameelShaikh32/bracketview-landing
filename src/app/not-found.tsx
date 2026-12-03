import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import { APP_URL } from "@/lib/seo";

export default function NotFound() {
    return (
        <main className="mx-auto flex max-w-3xl flex-col items-start px-4 py-28 sm:px-6 lg:px-8">
            <Eyebrow number="404" label="Page not found" />
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
                That path doesn&apos;t{" "}
                <span className="italic font-medium text-accent">exist.</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-secondary">
                The page you requested may have moved or never existed. Head
                back home or open the JSON workspace directly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/" variant="primary" size="md" arrow>
                    Back to home
                </Button>
                <Button
                    href={APP_URL}
                    external
                    variant="secondary"
                    size="md"
                    arrow
                >
                    Open the workspace
                </Button>
            </div>
        </main>
    );
}
