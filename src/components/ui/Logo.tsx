import { cx } from "@/lib/utils";

/** The NEXUS N mark, same paths as the app's nexus_logo_flat.svg. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="130 130 740 740" className={cx("h-8 w-8 shrink-0", className)} aria-hidden="true">
      <path
        className="fill-ink"
        d="M150 150L380 150L660 392.7L660 150L850 150L850 300L591 559L340 341.5L340 467.6L150 657.6Z"
      />
      <path
        className="fill-blue"
        d="M850 850L620 850L340 607.3L340 850L150 850L150 700L409 441L660 658.5L660 532.4L850 342.4Z"
      />
    </svg>
  );
}
