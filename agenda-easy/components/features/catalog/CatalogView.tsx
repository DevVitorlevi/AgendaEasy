"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { CalendarX, SearchX } from "lucide-react";

import { CatalogFilters } from "@/components/features/catalog/CatalogFilters";
import { CatalogHeader } from "@/components/features/catalog/CatalogHeader";
import { CatalogPagination } from "@/components/features/catalog/CatalogPagination";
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

const CATALOG_PAGE_SIZE = 9;

const subscribe = () => () => {};

export function CatalogView({ services }: CatalogViewProps) {
  const isHydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [now] = useState(() => new Date());
  const [filters, setFilters] = useState(DEFAULT_CATALOG_FILTERS);
  const [page, setPage] = useState(1);
  const countRef = useRef<HTMLParagraphElement>(null);

  const items = isHydrated ? buildCatalog(services, now) : [];
  const options = getFilterOptions(items);
  const results = filterCatalog(items, filters);
  const count = `${results.length} ${results.length === 1 ? "serviço" : "serviços"}`;
  const totalPages = Math.max(1, Math.ceil(results.length / CATALOG_PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = results.slice(
    (currentPage - 1) * CATALOG_PAGE_SIZE,
    currentPage * CATALOG_PAGE_SIZE,
  );

  function updateFilters(changes: Partial<typeof filters>) {
    setFilters((current) => ({ ...current, ...changes }));
    setPage(1);
  }

  function setQuery(query: string) {
    updateFilters({ query });
  }

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    countRef.current?.focus();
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
            onChange={updateFilters}
          />
        )}

        <p
          ref={countRef}
          tabIndex={-1}
          aria-live="polite"
          className="scroll-mt-4 rounded-lg text-sm text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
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
                onClick={() => updateFilters(DEFAULT_CATALOG_FILTERS)}
              >
                Limpar filtros
              </Button>
            }
          />
        ) : (
          <>
            <ServiceGrid items={pageItems} />
            {totalPages > 1 && (
              <CatalogPagination
                page={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
