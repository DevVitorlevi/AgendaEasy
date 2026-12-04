import { isAfter, parseISO } from "date-fns";

import type { BookingService } from "@/lib/booking";
import { formatPrice } from "@/lib/format";

const MAX_PRICE_RANGES = 3;

export interface CatalogSlot {
  scheduleId: number;
  date: string;
  time: string;
}

export interface CatalogItem {
  id: number;
  nome: string;
  descricao: string | null;
  duracao: number;
  preco: number;
  profissionalNome: string | null;
  nextSlot: CatalogSlot;
}

export interface PriceRange {
  id: string;
  min: number;
  max: number;
  label: string;
}

export type CatalogSort = "next-slot" | "price";

export interface CatalogFilterState {
  query: string;
  duration: number | null;
  priceRangeId: string | null;
  professional: string | null;
  sort: CatalogSort;
}

export interface CatalogFilterOptions {
  durations: number[];
  priceRanges: PriceRange[];
  professionals: string[];
}

export const DEFAULT_CATALOG_FILTERS: CatalogFilterState = {
  query: "",
  duration: null,
  priceRangeId: null,
  professional: null,
  sort: "next-slot",
};

function findNextSlot(service: BookingService, now: Date): CatalogSlot | null {
  for (const day of service.days) {
    for (const slot of day.slots) {
      if (isAfter(parseISO(`${day.date}T${slot.time}`), now)) {
        return {
          scheduleId: slot.scheduleId,
          date: day.date,
          time: slot.time,
        };
      }
    }
  }

  return null;
}

export function buildCatalog(
  services: BookingService[],
  now: Date,
): CatalogItem[] {
  return services.flatMap((service) => {
    const nextSlot = findNextSlot(service, now);

    if (!nextSlot) return [];

    return [
      {
        id: service.id,
        nome: service.nome,
        descricao: service.descricao,
        duracao: service.duracao,
        preco: Number(service.preco),
        profissionalNome: service.profissionalNome,
        nextSlot,
      },
    ];
  });
}

function buildPriceRanges(items: CatalogItem[]): PriceRange[] {
  const prices = Array.from(
    new Set(items.map((item) => item.preco).filter(Number.isFinite)),
  ).sort((a, b) => a - b);

  if (prices.length < 2) return [];

  const count = Math.min(MAX_PRICE_RANGES, prices.length);

  return Array.from({ length: count }, (_, index) => {
    const group = prices.slice(
      Math.floor((index * prices.length) / count),
      Math.floor(((index + 1) * prices.length) / count),
    );
    const min = Math.min(...group);
    const max = Math.max(...group);

    return {
      id: `${min}-${max}`,
      min,
      max,
      label:
        min === max
          ? formatPrice(min)
          : `${formatPrice(min)} a ${formatPrice(max)}`,
    };
  });
}

export function getFilterOptions(items: CatalogItem[]): CatalogFilterOptions {
  const durations = Array.from(new Set(items.map((item) => item.duracao))).sort(
    (a, b) => a - b,
  );

  const professionals = Array.from(
    new Set(
      items.flatMap((item) =>
        item.profissionalNome ? [item.profissionalNome] : [],
      ),
    ),
  ).sort((a, b) => a.localeCompare(b, "pt-BR"));

  return {
    durations,
    priceRanges: buildPriceRanges(items),
    professionals: professionals.length > 1 ? professionals : [],
  };
}

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("pt-BR")
    .trim();
}

function matchesQuery(item: CatalogItem, query: string): boolean {
  const terms = normalizeText(query).split(/\s+/).filter(Boolean);
  const text = normalizeText(
    [item.nome, item.descricao, item.profissionalNome]
      .filter(Boolean)
      .join(" "),
  );

  return terms.every((term) => text.includes(term));
}

function compareNextSlot(a: CatalogItem, b: CatalogItem): number {
  return `${a.nextSlot.date}T${a.nextSlot.time}`.localeCompare(
    `${b.nextSlot.date}T${b.nextSlot.time}`,
  );
}

function compareName(a: CatalogItem, b: CatalogItem): number {
  return a.nome.localeCompare(b.nome, "pt-BR");
}

export function filterCatalog(
  items: CatalogItem[],
  filters: CatalogFilterState,
): CatalogItem[] {
  const { query, duration, priceRangeId, professional, sort } = filters;
  const range = buildPriceRanges(items).find(
    (option) => option.id === priceRangeId,
  );

  return items
    .filter(
      (item) =>
        matchesQuery(item, query) &&
        (duration === null || item.duracao === duration) &&
        (!range || (item.preco >= range.min && item.preco <= range.max)) &&
        (professional === null || item.profissionalNome === professional),
    )
    .sort((a, b) => {
      const primary =
        sort === "price" ? a.preco - b.preco : compareNextSlot(a, b);

      return primary || compareName(a, b);
    });
}
