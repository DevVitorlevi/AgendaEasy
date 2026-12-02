import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-2 text-primary", className)}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-6 shrink-0"
        role={showWordmark ? undefined : "img"}
        aria-hidden={showWordmark ? true : undefined}
        aria-label={showWordmark ? undefined : "AgendaEasy"}
      >
        <rect x="3" y="4.5" width="18" height="16" rx="3" />
        <path d="M3 9.5h18M8 3v3M16 3v3M9 15l2.2 2.2L15.5 13" />
      </svg>
      {showWordmark && (
        <span className="font-heading text-lg font-semibold tracking-tight">
          AgendaEasy
        </span>
      )}
    </span>
  );
}
