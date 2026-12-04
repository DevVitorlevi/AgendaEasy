import { ServiceCard } from "@/components/features/catalog/ServiceCard";
import type { CatalogItem } from "@/lib/catalog";

interface ServiceGridProps {
  items: CatalogItem[];
}

export function ServiceGrid({ items }: ServiceGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.id} className="min-w-0">
          <ServiceCard item={item} />
        </li>
      ))}
    </ul>
  );
}
