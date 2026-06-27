import type { ClaimStatus } from "@/lib/demos/types";
import { statusStyles } from "@/lib/demos/types";

type StatusBadgeProps = {
  status: ClaimStatus;
  className?: string;
  showDot?: boolean;
};

export function StatusBadge({
  status,
  className = "",
  showDot = false,
}: StatusBadgeProps) {
  const styles = statusStyles[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption font-medium ${styles.badge} ${className}`.trim()}
    >
      {showDot ? (
        <span
          aria-hidden
          className={`h-1.5 w-1.5 rounded-full ${styles.dot}`}
        />
      ) : null}
      {styles.label}
    </span>
  );
}
