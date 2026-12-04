import Link from "next/link";
import { CalendarIcon } from "lucide-react";

import { Logo } from "@/components/shared/Logo";
import { StatusBadge } from "@/components/shared/StatusBadge";
import type { ReservationStatus } from "@/types/api";

interface ExampleReservation {
  id: string;
  service: string;
  when: string;
  status: ReservationStatus;
}

// Dados fictícios só para ilustrar o painel; o bloco é rotulado "Exemplo".
const EXAMPLES: ExampleReservation[] = [
  {
    id: "corte",
    service: "Corte de cabelo",
    when: "Qui, 14:30",
    status: "aprovada",
  },
  {
    id: "manicure",
    service: "Manicure",
    when: "Sex, 09:00",
    status: "pendente",
  },
  { id: "barba", service: "Barba", when: "Sex, 16:15", status: "cancelada" },
];

export function AuthBrandPanel() {
  return (
    <section
      aria-label="Sobre o AgendaEasy"
      className="hidden flex-col gap-10 bg-primary p-10 text-primary-foreground lg:flex xl:p-12 dark:border-r dark:border-border dark:bg-secondary dark:text-foreground"
    >
      <Link
        href="/"
        className="w-fit rounded-md outline-none focus-visible:ring-3 focus-visible:ring-primary-foreground/60 dark:focus-visible:ring-ring/50"
      >
        <Logo className="text-primary-foreground dark:text-foreground" />
      </Link>

      <div className="flex flex-1 flex-col justify-center gap-8">
        <div className="space-y-3">
          <p className="font-heading text-3xl leading-tight font-bold tracking-tight xl:text-4xl">
            Seus horários, reservados online.
          </p>
          <p className="text-base text-primary-foreground/80 dark:text-muted-foreground">
            Cadastre serviços e horários. Seus clientes reservam sem criar conta
            e você aprova ou cancela pelo painel.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="rounded-xl bg-card p-4 text-card-foreground ring-1 ring-foreground/10 dark:bg-background dark:ring-primary/40"
        >
          <div className="flex items-center justify-between gap-3 pb-2">
            <p className="font-heading text-base font-semibold">Reservas</p>
            <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
              Exemplo
            </span>
          </div>

          <ul className="divide-y divide-border">
            {EXAMPLES.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="truncate text-sm font-medium">{item.service}</p>
                  <p className="inline-flex items-center gap-1.5 font-mono text-sm tabular-nums text-muted-foreground">
                    <CalendarIcon strokeWidth={1.75} className="size-4" />
                    {item.when}
                  </p>
                </div>
                <StatusBadge status={item.status} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
