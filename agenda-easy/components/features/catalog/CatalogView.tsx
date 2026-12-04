"use client";

import { useState, useSyncExternalStore } from "react";
import { CalendarX, SearchX } from "lucide-react";

import { CatalogFilters } from "@/components/features/catalog/CatalogFilters";
import { CatalogHeader } from "@/components/features/catalog/CatalogHeader";
import { CatalogSkeleton } from "@/components/features/catalog/CatalogSkeleton";
import { ServiceGrid } from "@/components/features/catalog/ServiceGrid";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import type { BookingService } from "@/lib/booking";
import {
  buildCatalog,
  DEFAULT_CATALOG_FILTERS,
  filterCatalog,
  getFilterOptions,
} from "@/lib/catalog";

interface CatalogViewProps {
  services: BookingService[];
}

const subscribe = () => () => {};

export function CatalogView({ services }: CatalogViewProps) {
  // "Próximo horário" depende do fuso do visitante: só calcula após hidratar.
  const isHydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [now] = useState(() => new Date());
  const [filters, setFilters] = useState(DEFAULT_CATALOG_FILTERS);

  const items = isHydrated ? buildCatalog(services, now) : [];
  const options = getFilterOptions(items);
  const results = filterCatalog(items, filters);
  const count = `${results.length} ${results.length === 1 ? "serviço" : "serviços"}`;

  function setQuery(query: string) {
    setFilters((current) => ({ ...current, query }));
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
      <CatalogHeader query={filters.query} onQueryChange={setQuery} />

      <div className="space-y-4 py-6 md:py-8">
        {items.length > 0 && (
          <CatalogFilters
            filters={filters}
            options={options}
            resultLabel={count}
            onChange={(changes) =>
              setFilters((current) => ({ ...current, ...changes }))
            }
          />
        )}

        <p aria-live="polite" className="text-sm text-muted-foreground">
          {isHydrated ? count : ""}
        </p>

        {!isHydrated ? (
          <CatalogSkeleton />
        ) : items.length === 0 ? (
          <EmptyState
            icon={CalendarX}
            title="Nenhum serviço disponível agora"
          />
        ) : results.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="Nenhum serviço encontrado"
            action={
              <Button
                type="button"
                variant="outline"
                size="xl"
                onClick={() => setFilters(DEFAULT_CATALOG_FILTERS)}
              >
                Limpar filtros
              </Button>
            }
          />
        ) : (
          <ServiceGrid items={results} />
        )}
      </div>
    </div>
  );
}
