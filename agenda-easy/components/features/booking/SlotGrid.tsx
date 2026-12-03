"use client";

import { Button } from "@/components/ui/button";
import { formatTime } from "@/lib/format";
import type { BookingSlot } from "@/lib/booking";
import { cn } from "@/lib/utils";

interface SlotGridProps {
  slots: BookingSlot[];
  selectedId: number | null;
  onSelect: (scheduleId: number) => void;
}

export function SlotGrid({ slots, selectedId, onSelect }: SlotGridProps) {
  return (
    <div
      role="group"
      aria-label="Horários disponíveis"
      className="grid grid-cols-3 gap-2 sm:grid-cols-4"
    >
      {slots.map((slot) => {
        const isSelected = slot.scheduleId === selectedId;

        return (
          <Button
            key={slot.scheduleId}
            type="button"
            size="xl"
            variant={isSelected ? "default" : "outline"}
            aria-pressed={isSelected}
            onClick={() => onSelect(slot.scheduleId)}
            className={cn("px-0 font-mono tabular-nums")}
          >
            {formatTime(slot.time)}
          </Button>
        );
      })}
    </div>
  );
}
