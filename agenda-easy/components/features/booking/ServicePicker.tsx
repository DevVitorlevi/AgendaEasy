"use client";

import { PriceText } from "@/components/shared/PriceText";
import { formatDuration } from "@/lib/format";
import type { BookingService } from "@/lib/booking";
import { cn } from "@/lib/utils";

interface ServicePickerProps {
  services: BookingService[];
  selectedId: number | null;
  onSelect: (serviceId: number) => void;
}

export function ServicePicker({
  services,
  selectedId,
  onSelect,
}: ServicePickerProps) {
  return (
    <ul className="grid gap-3" aria-label="Serviços disponíveis">
      {services.map((service) => {
        const isSelected = service.id === selectedId;

        return (
          <li key={service.id}>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(service.id)}
              className={cn(
                "flex min-h-11 w-full flex-col gap-1.5 rounded-xl bg-card p-4 text-left text-card-foreground outline-none transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                isSelected
                  ? "ring-2 ring-primary"
                  : "ring-1 ring-foreground/10 hover:ring-foreground/25",
              )}
            >
              <span className="flex items-start justify-between gap-3">
                <span className="font-heading text-base font-medium">
                  {service.nome}
                </span>
                <PriceText
                  value={service.preco}
                  className="shrink-0 text-base font-medium"
                />
              </span>
              <span className="font-mono text-sm tabular-nums text-muted-foreground">
                {formatDuration(service.duracao)}
              </span>
              {service.descricao && (
                <span className="line-clamp-2 text-sm text-muted-foreground">
                  {service.descricao}
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
