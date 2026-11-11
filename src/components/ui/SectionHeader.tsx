import Badge from "@/components/ui/Badge";

type SectionHeaderProps = {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
};

const SectionHeader = ({
  badge,
  title,
  description,
  align = "left",
  as = "h2",
}: SectionHeaderProps) => {
  const Heading = as;
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : ""}>
      {badge ? <Badge>{badge}</Badge> : null}
      <Heading
        className={`text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-4xl ${badge ? "mt-5" : ""}`}
      >
        {title}
      </Heading>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
};

export default SectionHeader;
