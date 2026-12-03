import {
  formatDate,
  formatDuration,
  formatPrice,
  formatTime,
} from "@/lib/format";

export interface BookingSummaryData {
  scheduleId: number;
  serviceName: string;
  date: string;
  time: string;
  duracao: number;
  preco: string | number;
  profissionalNome: string | null;
}

interface BookingSummaryProps {
  data: BookingSummaryData;
}

export function BookingSummary({ data }: BookingSummaryProps) {
  const rows: { label: string; value: string; mono?: boolean }[] = [
    { label: "Serviço", value: data.serviceName },
    { label: "Data", value: formatDate(data.date), mono: true },
    { label: "Horário", value: formatTime(data.time), mono: true },
    { label: "Duração", value: formatDuration(data.duracao) },
    ...(data.profissionalNome
      ? [{ label: "Profissional", value: data.profissionalNome }]
      : []),
  ];

  return (
    <section
      aria-labelledby="resumo-reserva"
      className="rounded-xl bg-card p-4 ring-1 ring-foreground/10 md:p-6"
    >
      <h2
        id="resumo-reserva"
        className="mb-4 font-heading text-lg font-semibold md:text-xl"
      >
        Resumo da reserva
      </h2>

      <dl className="flex flex-col gap-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-4"
          >
            <dt className="text-sm text-muted-foreground">{row.label}</dt>
            <dd
              className={
                row.mono
                  ? "text-right font-mono font-medium tabular-nums"
                  : "text-right font-medium"
              }
            >
              {row.value}
            </dd>
          </div>
        ))}

        <div className="mt-1 flex items-baseline justify-between gap-4 border-t border-border pt-4">
          <dt className="text-sm text-muted-foreground">Preço</dt>
          <dd className="font-mono text-lg font-semibold tabular-nums">
            {formatPrice(data.preco)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
