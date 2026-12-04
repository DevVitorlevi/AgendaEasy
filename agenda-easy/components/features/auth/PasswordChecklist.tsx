import { CircleCheckIcon, CircleIcon, CircleXIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from "@/lib/validations/auth.schema";

type RuleState = "pending" | "met" | "unmet";

interface PasswordChecklistProps {
  id: string;
  value: string;
  showErrors: boolean;
}

const STATE_CONFIG = {
  pending: {
    icon: CircleIcon,
    iconClass: "text-muted-foreground",
    textClass: "text-muted-foreground",
    srLabel: "pendente",
  },
  met: {
    icon: CircleCheckIcon,
    iconClass: "text-success",
    textClass: "text-foreground",
    srLabel: "atendido",
  },
  unmet: {
    icon: CircleXIcon,
    iconClass: "text-destructive",
    textClass: "text-destructive",
    srLabel: "não atendido",
  },
} as const;

export function PasswordChecklist({
  id,
  value,
  showErrors,
}: PasswordChecklistProps) {
  const length = value.length;

  const minState: RuleState =
    length >= PASSWORD_MIN_LENGTH ? "met" : showErrors ? "unmet" : "pending";

  const maxState: RuleState =
    length === 0 ? "pending" : length <= PASSWORD_MAX_LENGTH ? "met" : "unmet";

  const rules: { key: string; label: string; state: RuleState }[] = [
    {
      key: "min",
      label: `Pelo menos ${PASSWORD_MIN_LENGTH} caracteres`,
      state: minState,
    },
    {
      key: "max",
      label: `No máximo ${PASSWORD_MAX_LENGTH} caracteres`,
      state: maxState,
    },
  ];

  return (
    <ul id={id} aria-label="Requisitos da senha" className="space-y-1">
      {rules.map((rule) => {
        const config = STATE_CONFIG[rule.state];
        const Icon = config.icon;

        return (
          <li
            key={rule.key}
            className={cn(
              "flex items-center gap-2 text-sm transition-colors",
              config.textClass,
            )}
          >
            <Icon
              strokeWidth={1.75}
              className={cn("size-4 shrink-0", config.iconClass)}
              aria-hidden="true"
            />
            <span>
              {rule.label}
              <span className="sr-only"> — {config.srLabel}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
