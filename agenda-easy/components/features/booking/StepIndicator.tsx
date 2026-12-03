import { CheckIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const STEPS = ["Serviço", "Data", "Horário", "Dados"] as const;

interface StepIndicatorProps {
  current: 0 | 1 | 2 | 3;
  className?: string;
}

export function StepIndicator({ current, className }: StepIndicatorProps) {
  return (
    <nav aria-label="Etapas da reserva" className={className}>
      <ol className="flex items-center gap-2">
        {STEPS.map((label, index) => {
          const isDone = index < current;
          const isCurrent = index === current;
          const isLast = index === STEPS.length - 1;

          return (
            <li
              key={label}
              aria-current={isCurrent ? "step" : undefined}
              className={cn("flex items-center gap-2", !isLast && "flex-1")}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border font-mono text-sm tabular-nums",
                  isDone && "border-primary bg-primary text-primary-foreground",
                  isCurrent && "border-primary bg-background text-primary",
                  !isDone &&
                    !isCurrent &&
                    "border-border bg-background text-muted-foreground",
                )}
              >
                {isDone ? (
                  <CheckIcon strokeWidth={1.75} className="size-4" />
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={cn(
                  "text-sm whitespace-nowrap",
                  isCurrent
                    ? "font-medium text-foreground"
                    : "text-muted-foreground",
                  !isCurrent && "hidden sm:inline",
                )}
              >
                {label}
                <span className="sr-only">
                  {isDone ? " (concluída)" : isCurrent ? " (etapa atual)" : ""}
                </span>
              </span>
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px min-w-3 flex-1",
                    isDone ? "bg-primary" : "bg-border",
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
