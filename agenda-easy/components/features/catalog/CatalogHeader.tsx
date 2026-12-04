"use client";

import { useRef } from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CatalogHeaderProps {
  query: string;
  onQueryChange: (query: string) => void;
}

export function CatalogHeader({ query, onQueryChange }: CatalogHeaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function clearQuery() {
    onQueryChange("");
    inputRef.current?.focus();
  }

  return (
    <div className="space-y-3 pt-6 md:pt-10">
      <h1 className="font-heading text-3xl font-bold tracking-tight md:text-[2.5rem]">
        AgendaEasy
      </h1>
      <p className="text-base text-muted-foreground">
        Encontre um serviço e reserve seu horário.
      </p>
      <div role="search" className="max-w-md space-y-2 pt-2">
        <Label htmlFor="catalog-search">Buscar serviço</Label>
        <div className="relative">
          <Search
            aria-hidden="true"
            strokeWidth={1.75}
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            ref={inputRef}
            id="catalog-search"
            type="search"
            autoComplete="off"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            className="pr-12 pl-10 md:text-base [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <Button
              type="button"
              variant="ghost"
              aria-label="Limpar busca"
              onClick={clearQuery}
              className="absolute top-0 right-0 h-full w-11"
            >
              <X aria-hidden="true" strokeWidth={1.75} />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
