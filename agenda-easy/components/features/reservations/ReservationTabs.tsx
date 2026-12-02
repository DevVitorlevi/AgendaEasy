"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ReservationStatus } from "@/types/api";

export type StatusFilter = "todas" | ReservationStatus;

const FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "todas", label: "Todas" },
  { value: "pendente", label: "Pendentes" },
  { value: "aprovada", label: "Aprovadas" },
  { value: "cancelada", label: "Canceladas" },
];

export function isStatusFilter(value: unknown): value is StatusFilter {
  return FILTERS.some((filter) => filter.value === value);
}

interface ReservationTabsProps {
  value: StatusFilter;
  onValueChange: (value: StatusFilter) => void;
  counts: Record<StatusFilter, number>;
}

export function ReservationTabs({
  value,
  onValueChange,
  counts,
}: ReservationTabsProps) {
  return (
    <Tabs
      value={value}
      onValueChange={(next) => {
        if (isStatusFilter(next)) {
          onValueChange(next);
        }
      }}
    >
      <div className="overflow-x-auto">
        <TabsList
          aria-label="Filtrar reservas por status"
          className="min-w-full group-data-horizontal/tabs:h-11 md:group-data-horizontal/tabs:h-8"
        >
          {FILTERS.map((filter) => (
            <TabsTrigger
              key={filter.value}
              value={filter.value}
              className="px-3"
            >
              {filter.label}
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {counts[filter.value]}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
    </Tabs>
  );
}
