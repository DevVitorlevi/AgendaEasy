"use client";

import { useId } from "react";
import { SlidersHorizontal, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type {
  CatalogFilterOptions,
  CatalogFilterState,
  CatalogSort,
} from "@/lib/catalog";
import { formatDuration } from "@/lib/format";

const ALL = "all";

interface Option {
  value: string;
  label: string;
}

interface FilterSelectProps {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
}

function FilterSelect({ label, value, options, onChange }: FilterSelectProps) {
  const id = useId();

  return (
    <div className="flex min-w-0 flex-col gap-2 lg:w-52">
      <Label htmlFor={id}>{label}</Label>
      <Select
        items={options}
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string") onChange(next);
        }}
      >
        <SelectTrigger id={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="min-h-11 lg:min-h-9"
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

interface CatalogFiltersProps {
  filters: CatalogFilterState;
  options: CatalogFilterOptions;
  resultLabel: string;
  onChange: (changes: Partial<CatalogFilterState>) => void;
}

export function CatalogFilters({
  filters,
  options,
  resultLabel,
  onChange,
}: CatalogFiltersProps) {
  const range = options.priceRanges.find(
    (item) => item.id === filters.priceRangeId,
  );

  const chips: { label: string; clear: Partial<CatalogFilterState> }[] = [];

  if (filters.duration !== null) {
    chips.push({
      label: formatDuration(filters.duration),
      clear: { duration: null },
    });
  }
  if (range) {
    chips.push({ label: range.label, clear: { priceRangeId: null } });
  }
  if (filters.professional !== null) {
    chips.push({
      label: filters.professional,
      clear: { professional: null },
    });
  }

  const controls = (
    <>
      <FilterSelect
        label="Duração"
        value={filters.duration === null ? ALL : String(filters.duration)}
        options={[
          { value: ALL, label: "Qualquer duração" },
          ...options.durations.map((duration) => ({
            value: String(duration),
            label: formatDuration(duration),
          })),
        ]}
        onChange={(value) =>
          onChange({ duration: value === ALL ? null : Number(value) })
        }
      />
      {options.priceRanges.length > 0 && (
        <FilterSelect
          label="Preço"
          value={filters.priceRangeId ?? ALL}
          options={[
            { value: ALL, label: "Qualquer preço" },
            ...options.priceRanges.map((item) => ({
              value: item.id,
              label: item.label,
            })),
          ]}
          onChange={(value) =>
            onChange({ priceRangeId: value === ALL ? null : value })
          }
        />
      )}
      {options.professionals.length > 0 && (
        <FilterSelect
          label="Profissional"
          value={filters.professional ?? ALL}
          options={[
            { value: ALL, label: "Todos" },
            ...options.professionals.map((name) => ({
              value: name,
              label: name,
            })),
          ]}
          onChange={(value) =>
            onChange({ professional: value === ALL ? null : value })
          }
        />
      )}
      <FilterSelect
        label="Ordenar por"
        value={filters.sort}
        options={[
          { value: "next-slot", label: "Próximo horário" },
          { value: "price", label: "Menor preço" },
        ]}
        onChange={(value) => {
          const sort: CatalogSort = value === "price" ? "price" : "next-slot";
          onChange({ sort });
        }}
      />
    </>
  );

  return (
    <div className="space-y-3">
      <div className="hidden flex-wrap gap-3 lg:flex">{controls}</div>

      <Sheet>
        <SheetTrigger
          render={<Button variant="outline" size="xl" className="lg:hidden" />}
        >
          <SlidersHorizontal aria-hidden="true" strokeWidth={1.75} />
          Filtros
        </SheetTrigger>
        <SheetContent
          side="bottom"
          showCloseButton={false}
          className="max-h-[85dvh] overflow-y-auto"
        >
          <SheetHeader>
            <SheetTitle>Filtros</SheetTitle>
            <SheetDescription>Refine e ordene os serviços.</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-4 px-4">{controls}</div>
          <SheetFooter>
            <SheetClose render={<Button size="xl" />}>
              Ver {resultLabel}
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <Button
              key={chip.label}
              type="button"
              variant="secondary"
              aria-label={`Remover filtro ${chip.label}`}
              onClick={() => onChange(chip.clear)}
              className="h-11 rounded-full px-4"
            >
              {chip.label}
              <X aria-hidden="true" strokeWidth={1.75} />
            </Button>
          ))}
          <Button
            type="button"
            variant="link"
            className="h-11"
            onClick={() =>
              onChange({
                duration: null,
                priceRangeId: null,
                professional: null,
              })
            }
          >
            Limpar filtros
          </Button>
        </div>
      )}
    </div>
  );
}
