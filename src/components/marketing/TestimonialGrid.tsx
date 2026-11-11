import { testimonials } from "@/app/data/constant";
import Reveal from "@/components/motion/Reveal";
import StaggerGroup from "@/components/motion/StaggerGroup";
import { Quote, Star } from "lucide-react";
import Link from "next/link";

const TestimonialGrid = () => {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2
            id="testimonials-heading"
            className="text-2xl font-semibold sm:text-3xl"
          >
            Developers trust BracketView
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Verified reviews from{" "}
            <Link
              href="https://www.softwareadvice.com/product/560735-BracketView/#reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium link"
            >
              Software Advice
            </Link>{" "}
            — 4.8 overall rating.
          </p>
        </Reveal>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {testimonials.slice(0, 3).map((item) => (
            <article
              key={item.name}
              className="flex h-full flex-col p-6 sm:p-8 rounded-2xl border border-line bg-surface hover-lift"
            >
              <div className="flex items-start justify-between gap-3">
                <Quote
                  size={20}
                  className="shrink-0 text-accent dark:text-accent"
                  aria-hidden
                />
                {item.rating ? (
                  <div
                    className="flex items-center gap-0.5"
                    role="img"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        size={14}
                        className={
                          index < item.rating!
                            ? "fill-accent text-accent"
                            : "text-muted-foreground"
                        }
                        aria-hidden
                      />
                    ))}
                  </div>
                ) : null}
              </div>
              {item.title ? (
                <h3 className="mt-4 text-sm font-semibold text-foreground">
                  {item.title}
                </h3>
              ) : null}
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-line pt-4">
                <p className="text-sm font-semibold text-foreground">
                  {item.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {item.role}
                </p>
                {item.source && item.sourceUrl ? (
                  <Link
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs font-medium link"
                  >
                    Verified on {item.source}
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default TestimonialGrid;
