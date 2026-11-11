import { Lock } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";

type ClientSidePrivacyBadgeProps = ComponentPropsWithoutRef<"div"> & {
  /** Show the full sentence on every viewport (compact layout) */
  compact?: boolean;
};

const ClientSidePrivacyBadge = ({
  compact = false,
  className = "",
  ...props
}: ClientSidePrivacyBadgeProps) => {
  const label =
    "Viewing, formatting, and querying run in your browser. Optional AI, snapshot links, and Webhook Tester use the server only when you choose them.";

  return (
    <div
      role="status"
      aria-label={label}
      title={label}
      className={[
        "inline-flex max-w-full items-start gap-2 text-left",
        "text-xs leading-relaxed text-muted-foreground sm:text-[13px]",
        "select-none",
        className,
      ].join(" ")}
      {...props}
    >
      <Lock
        size={13}
        strokeWidth={2}
        aria-hidden
        className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
      />

      {compact ? (
        <span>{label}</span>
      ) : (
        <span className="truncate">{label}</span>
      )}
    </div>
  );
};

export default ClientSidePrivacyBadge;
