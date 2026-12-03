import { featuredOnLinks } from "@/app/data/constant";
import Image from "next/image";

const imageClassName =
    "h-7 w-auto max-w-[140px] object-contain grayscale opacity-65 transition duration-200 group-hover:grayscale-0 group-hover:opacity-100 sm:h-8";

function BadgeRow({ ariaHidden = false }: { ariaHidden?: boolean }) {
    return (
        <ul
            aria-hidden={ariaHidden || undefined}
            className="flex shrink-0 items-center gap-x-10 px-5 sm:gap-x-14 sm:px-7"
        >
            {featuredOnLinks.map((item) => (
                <li key={item.label}>
                    <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={ariaHidden ? -1 : undefined}
                        aria-label={item.label}
                        className="group inline-flex min-h-11 items-center justify-center"
                    >
                        {"imageSrc" in item && item.imageSrc ? (
                            <Image
                                src={item.imageSrc}
                                alt={item.imageAlt}
                                width={item.imageWidth}
                                height={item.imageHeight}
                                sizes="140px"
                                loading="lazy"
                                className={imageClassName}
                            />
                        ) : (
                            <>
                                <Image
                                    src={item.imgLightSrc!}
                                    alt={item.imageAlt}
                                    width={item.imageWidth}
                                    height={item.imageHeight}
                                    sizes="140px"
                                    loading="lazy"
                                    className={`${imageClassName} dark:hidden`}
                                />
                                <Image
                                    src={item.imgDarkSrc!}
                                    alt={item.imageAlt}
                                    width={item.imageWidth}
                                    height={item.imageHeight}
                                    sizes="140px"
                                    loading="lazy"
                                    className={`hidden ${imageClassName} dark:inline`}
                                />
                            </>
                        )}
                    </a>
                </li>
            ))}
        </ul>
    );
}

export default function Marquee() {
    return (
        <section
            id="featured-on"
            aria-label="Featured on"
            className="border-y border-border-subtle bg-surface/60 py-7"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                <p className="mb-5 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
                    Featured on
                </p>
                <div className="relative overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                    <div className="bv-marquee-track">
                        <BadgeRow />
                        <BadgeRow ariaHidden />
                    </div>
                </div>
            </div>
        </section>
    );
}
