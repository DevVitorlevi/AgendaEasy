import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

interface CatalogPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function CatalogPagination({
  page,
  totalPages,
  onPageChange,
}: CatalogPaginationProps) {
  return (
    <nav
      aria-label="Paginação"
      className="flex items-center justify-between gap-3 pt-4"
    >
      <Button
        type="button"
        variant="outline"
        className="h-11"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeftIcon strokeWidth={1.75} aria-hidden="true" />
        Anterior
      </Button>
      <p className="text-sm text-muted-foreground">
        Página <span className="tabular-nums">{page}</span> de{" "}
        <span className="tabular-nums">{totalPages}</span>
      </p>
      <Button
        type="button"
        variant="outline"
        className="h-11"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Próxima
        <ChevronRightIcon strokeWidth={1.75} aria-hidden="true" />
      </Button>
    </nav>
  );
}
