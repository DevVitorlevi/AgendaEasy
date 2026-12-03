"use client";

import { useMemo } from "react";
import { parseISO } from "date-fns";

import { Calendar } from "@/components/ui/calendar";
import { toDateKey } from "@/lib/booking";

interface DatePickerProps {
  availableDates: string[];
  selected: string | null;
  onSelect: (date: string) => void;
}

export function DatePicker({
  availableDates,
  selected,
  onSelect,
}: DatePickerProps) {
  const { enabled, first, last } = useMemo(() => {
    const sorted = [...availableDates].sort();

    return {
      enabled: new Set(sorted),
      first: sorted[0] ? parseISO(sorted[0]) : undefined,
      last: sorted.length > 0 ? parseISO(sorted[sorted.length - 1]) : undefined,
    };
  }, [availableDates]);

  return (
    <Calendar
      mode="single"
      selected={selected ? parseISO(selected) : undefined}
      onSelect={(date: Date | undefined) => {
        if (date) onSelect(toDateKey(date));
      }}
      disabled={(date: Date) => !enabled.has(toDateKey(date))}
      defaultMonth={selected ? parseISO(selected) : first}
      startMonth={first}
      endMonth={last}
      showOutsideDays={false}
      classNames={{ root: "w-full" }}
      className="w-full rounded-xl p-3 ring-1 ring-foreground/10 [--cell-size:--spacing(11)]"
    />
  );
}
