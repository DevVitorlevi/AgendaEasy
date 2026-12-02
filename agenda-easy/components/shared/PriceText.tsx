import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

interface PriceTextProps {
  value: string | number | null | undefined;
  className?: string;
}

export function PriceText({ value, className }: PriceTextProps) {
  return (
    <span className={cn("font-mono tabular-nums", className)}>
      {formatPrice(value)}
    </span>
  );
}
