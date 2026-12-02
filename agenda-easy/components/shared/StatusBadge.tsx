import {
  CircleCheckIcon,
  CircleIcon,
  CircleXIcon,
  ClockIcon,
  LockIcon,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ReservationStatus, ScheduleStatus } from "@/types/api";

type Status = ReservationStatus | ScheduleStatus;

interface StatusConfig {
  label: string;
  icon: LucideIcon;
  badgeClass: string;
  iconClass: string;
}

const STATUS_CONFIG: Record<Status, StatusConfig> = {
  pendente: {
    label: "Pendente",
    icon: ClockIcon,
    badgeClass: "bg-warning/15",
    iconClass: "text-warning",
  },
  aprovada: {
    label: "Aprovada",
    icon: CircleCheckIcon,
    badgeClass: "bg-success/15",
    iconClass: "text-success",
  },
  cancelada: {
    label: "Cancelada",
    icon: CircleXIcon,
    badgeClass: "bg-destructive/10",
    iconClass: "text-destructive",
  },
  disponível: {
    label: "Livre",
    icon: CircleIcon,
    badgeClass: "bg-success/15",
    iconClass: "text-success",
  },
  reservado: {
    label: "Reservado",
    icon: LockIcon,
    badgeClass: "bg-muted",
    iconClass: "text-muted-foreground",
  },
};

interface StatusBadgeProps {
  status: Status;
  size?: "default" | "lg";
  className?: string;
}

export function StatusBadge({
  status,
  size = "default",
  className,
}: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;

  return (
    <Badge
      variant="secondary"
      className={cn(
        "text-foreground",
        config.badgeClass,
        size === "lg" && "h-7 gap-1.5 px-3 text-sm [&>svg]:size-4!",
        className,
      )}
    >
      <Icon
        strokeWidth={1.75}
        className={config.iconClass}
        aria-hidden="true"
      />
      {config.label}
    </Badge>
  );
}
