"use client";

import Link from "next/link";
import { CalendarCheckIcon } from "lucide-react";

import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { DateText } from "@/components/shared/DateText";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useReservations } from "@/hooks/useReservations";

import { getUpcomingReservations } from "./upcoming";

const MAX_ITEMS = 5;

export function UpcomingReservations() {
  const { data, isPending, isError, refetch } = useReservations(1);
  const upcoming = data
    ? getUpcomingReservations(data.reservas).slice(0, MAX_ITEMS)
    : [];

  return (
    <section aria-labelledby="proximas-titulo" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <h2 id="proximas-titulo" className="font-heading text-xl font-semibold">
          Próximas reservas
        </h2>
        <Link
          href="/dashboard/reservas"
          className={buttonVariants({
            variant: "ghost",
            className: "min-h-11 px-3 md:min-h-8",
          })}
        >
          Ver todas
        </Link>
      </div>

      {isPending && (
        <div role="status" aria-busy="true">
          <span className="sr-only">Carregando próximas reservas…</span>
          <Card className="gap-0 py-0">
            <div className="divide-y divide-border">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="flex h-16 items-center px-4">
                  <Skeleton className="h-10 w-full" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {isError && <ErrorState onRetry={() => void refetch()} />}

      {!isPending && !isError && upcoming.length === 0 && (
        <EmptyState
          icon={CalendarCheckIcon}
          title="Nenhuma reserva próxima"
          description="Cadastre horários para os clientes poderem reservar. As reservas novas aparecem aqui."
          action={
            <Link
              href="/dashboard/horarios"
              className={buttonVariants({ variant: "outline", size: "xl" })}
            >
              Ver horários
            </Link>
          }
        />
      )}

      {!isPending && !isError && upcoming.length > 0 && (
        <Card className="gap-0 py-0">
          <ul className="divide-y divide-border">
            {upcoming.map((reservation) => (
              <li
                key={reservation.id}
                className="flex min-h-14 flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">
                    {reservation.clienteNome}
                  </p>
                  <p className="truncate text-sm text-muted-foreground">
                    {reservation.Schedule?.service?.nome ?? "Serviço"}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <DateText
                    date={reservation.Schedule?.data}
                    time={reservation.Schedule?.hora}
                    className="text-sm"
                  />
                  <StatusBadge status={reservation.status} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </section>
  );
}
