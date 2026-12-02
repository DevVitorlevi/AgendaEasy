import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface StatCardProps {
  label: string;
  value?: number;
  hint?: string;
  href: string;
  icon: LucideIcon;
  isLoading?: boolean;
  isError?: boolean;
}

export function StatCard({
  label,
  value,
  hint,
  href,
  icon: Icon,
  isLoading = false,
  isError = false,
}: StatCardProps) {
  if (isLoading) {
    return <Skeleton className="h-28 rounded-xl" />;
  }

  return (
    <Link
      href={href}
      className="group block rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Card className="min-h-28 justify-center transition duration-200 ease-out group-hover:-translate-y-0.5 group-hover:ring-foreground/20 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <div className="flex flex-col gap-1 px-(--card-spacing)">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon strokeWidth={1.75} className="size-4" aria-hidden="true" />
            {label}
          </div>
          <p className="font-heading text-3xl leading-tight font-bold tabular-nums">
            {isError || value === undefined ? "—" : value}
          </p>
          <p className="text-xs text-muted-foreground">
            {isError ? "Não foi possível carregar" : hint}
          </p>
        </div>
      </Card>
    </Link>
  );
}
