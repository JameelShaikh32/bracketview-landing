import { featuredOnLinks } from "@/app/data/constant";
import { Braces, Users } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

const metrics = [
  {
    label: "Active developers",
    value: "1,000+",
    icon: Users,
  },
  {
    label: "JSON documents processed",
    value: "2M+",
    icon: Braces,
  },
  {
    label: "GitHub community",
    value: "Public on GitHub",
    icon: FaGithub,
    href: "https://github.com/JameelShaikh32/bracketview-landing",
  },
] as const;

const TrustStrip = () => {
  return (
    <section
      aria-labelledby="trust-strip-heading"
      className="w-full px-4 pb-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 id="trust-strip-heading" className="sr-only">
          Trusted by developers
        </h2>
        <div className="px-6 py-8 sm:px-10 rounded-2xl border border-line bg-surface transition-colors hover:border-foreground/25">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {metrics.map((metric) => {
              const Icon = metric.icon;
              const content = (
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-subtle text-foreground">
                    <Icon size={18} aria-hidden />
                  </span>
                  <div>
                    <p className="text-lg font-semibold tracking-tight text-foreground">
                      {metric.value}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {metric.label}
                    </p>
                  </div>
                </div>
              );

              if ("href" in metric && metric.href) {
                return (
                  <Link
                    key={metric.label}
                    href={metric.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-opacity hover:opacity-80"
                  >
                    {content}
                  </Link>
                );
              }

              return <div key={metric.label}>{content}</div>;
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-line pt-8">
            {featuredOnLinks.slice(0, 4).map((item) => {
              const imageSrc =
                "imageSrc" in item && item.imageSrc
                  ? item.imageSrc
                  : item.imgLightSrc;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center opacity-70 transition-opacity hover:opacity-100"
                >
                  <Image
                    src={imageSrc!}
                    alt={item.imageAlt}
                    width={item.imageWidth}
                    height={item.imageHeight}
                    className="h-8 w-auto object-contain sm:h-10"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
