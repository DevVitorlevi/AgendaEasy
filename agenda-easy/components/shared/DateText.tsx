import { formatDate, formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";

interface DateTextProps {
  date?: string | null;
  time?: string | null;
  className?: string;
}

export function DateText({ date, time, className }: DateTextProps) {
  const parts: string[] = [];

  if (date) parts.push(formatDate(date));
  if (time) parts.push(formatTime(time));

  const dateTime = date && time ? `${date}T${time}` : (date ?? undefined);

  return (
    <time dateTime={dateTime} className={cn("tabular-nums", className)}>
      {parts.length > 0 ? parts.join(" · ") : "—"}
    </time>
  );
}
