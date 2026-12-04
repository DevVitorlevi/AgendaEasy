import Link from "next/link";

import { DateText } from "@/components/shared/DateText";
import { PriceText } from "@/components/shared/PriceText";
import type { CatalogItem } from "@/lib/catalog";
import { formatDuration } from "@/lib/format";

interface ServiceCardProps {
  item: CatalogItem;
}

export function ServiceCard({ item }: ServiceCardProps) {
  return (
    <Link
      href={`/reservar?servico=${item.id}`}
      className="flex h-full flex-col gap-4 rounded-xl bg-card p-5 text-card-foreground ring-1 ring-foreground/10 outline-none transition-transform duration-150 hover:-translate-y-0.5 hover:ring-foreground/25 focus-visible:ring-3 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-6"
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-lg font-semibold wrap-break-word md:text-[1.375rem]">
          {item.nome}
        </h2>
        {item.descricao && (
          <p className="line-clamp-2 text-base text-muted-foreground wrap-break-word">
            {item.descricao}
          </p>
        )}
        {item.profissionalNome && (
          <p className="text-sm text-muted-foreground wrap-break-word">
            com {item.profissionalNome}
          </p>
        )}
      </div>

      <div className="mt-auto flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-mono text-sm tabular-nums">
            {formatDuration(item.duracao)}
          </span>
          <PriceText value={item.preco} className="text-lg font-medium" />
        </div>
        <p className="flex flex-wrap items-baseline gap-x-2 border-t border-border pt-3 text-sm">
          <span className="text-muted-foreground">Próximo horário</span>
          <DateText
            date={item.nextSlot.date}
            time={item.nextSlot.time}
            className="font-mono"
          />
        </p>
      </div>
    </Link>
  );
}
