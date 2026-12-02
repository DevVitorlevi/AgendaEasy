"use client";

import {
  CalendarCheckIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XIcon,
} from "lucide-react";
import { useState } from "react";

import { DateText } from "@/components/shared/DateText";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useReservations } from "@/hooks/useReservations";
import type { Reservation } from "@/types/api";

import { ApproveReservationDialog } from "./ApproveReservationDialog";
import { RejectReservationDialog } from "./RejectReservationDialog";
import { ReservationTabs, type StatusFilter } from "./ReservationTabs";

const EMPTY_FILTER_LABELS: Record<Exclude<StatusFilter, "todas">, string> = {
  pendente: "pendente",
  aprovada: "aprovada",
  cancelada: "cancelada",
};

function ReservationsSkeleton() {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">Carregando reservas…</span>
      <div className="hidden flex-col gap-2 md:flex">
        <Skeleton className="h-10" />
        <Skeleton className="h-14" />
        <Skeleton className="h-14" />
        <Skeleton className="h-14" />
        <Skeleton className="h-14" />
        <Skeleton className="h-14" />
      </div>
      <div className="flex flex-col gap-3 md:hidden">
        <Skeleton className="h-36 rounded-xl" />
        <Skeleton className="h-36 rounded-xl" />
        <Skeleton className="h-36 rounded-xl" />
      </div>
    </div>
  );
}

function serviceLabel(reservation: Reservation): string {
  return (
    reservation.Schedule?.service?.nome ?? `Horário #${reservation.scheduleId}`
  );
}

export function ReservationsTable() {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<StatusFilter>("todas");
  const [approveTarget, setApproveTarget] = useState<Reservation | null>(null);
  const [approveOpen, setApproveOpen] = useState(false);
  const [rejectTarget, setRejectTarget] = useState<Reservation | null>(null);
  const [rejectOpen, setRejectOpen] = useState(false);

  const { data, isPending, isError, error, refetch } = useReservations(page);

  function requestApprove(reservation: Reservation) {
    setApproveTarget(reservation);
    setApproveOpen(true);
  }

  function requestReject(reservation: Reservation) {
    setRejectTarget(reservation);
    setRejectOpen(true);
  }

  function renderActions(reservation: Reservation, withLabel: boolean) {
    const client = reservation.clienteNome;

    return (
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant={withLabel ? "outline" : "ghost"}
          className={withLabel ? "h-11 flex-1" : "size-11 md:size-8"}
          disabled={reservation.status !== "pendente"}
          aria-label={withLabel ? undefined : `Aprovar reserva de ${client}`}
          onClick={() => requestApprove(reservation)}
        >
          <CheckIcon strokeWidth={1.75} aria-hidden="true" />
          {withLabel && "Aprovar"}
        </Button>
        <Button
          type="button"
          variant={withLabel ? "outline" : "ghost"}
          className={withLabel ? "h-11 flex-1" : "size-11 md:size-8"}
          disabled={reservation.status === "cancelada"}
          aria-label={withLabel ? undefined : `Cancelar reserva de ${client}`}
          onClick={() => requestReject(reservation)}
        >
          <XIcon strokeWidth={1.75} aria-hidden="true" />
          {withLabel && "Cancelar"}
        </Button>
      </div>
    );
  }

  function renderContent() {
    if (isPending) {
      return <ReservationsSkeleton />;
    }

    if (isError) {
      return (
        <ErrorState
          title="Não foi possível carregar as reservas"
          description={error.message}
          onRetry={() => void refetch()}
        />
      );
    }

    if (data.reservas.length === 0) {
      return (
        <EmptyState
          icon={CalendarCheckIcon}
          title="Nenhuma reserva ainda"
          description="Quando um cliente reservar um horário, a reserva aparece aqui para você aprovar ou cancelar."
        />
      );
    }

    const counts: Record<StatusFilter, number> = {
      todas: data.reservas.length,
      pendente: data.reservas.filter((r) => r.status === "pendente").length,
      aprovada: data.reservas.filter((r) => r.status === "aprovada").length,
      cancelada: data.reservas.filter((r) => r.status === "cancelada").length,
    };

    const visible =
      filter === "todas"
        ? data.reservas
        : data.reservas.filter((r) => r.status === filter);

    return (
      <div className="flex flex-col gap-4">
        <ReservationTabs
          value={filter}
          onValueChange={setFilter}
          counts={counts}
        />

        {visible.length === 0 ? (
          <EmptyState
            icon={CalendarCheckIcon}
            title="Nada por aqui"
            description={
              filter === "todas"
                ? "Nenhuma reserva nesta página."
                : `Nenhuma reserva ${EMPTY_FILTER_LABELS[filter]} nesta página.`
            }
          />
        ) : (
          <>
            <div className="hidden rounded-xl ring-1 ring-foreground/10 md:block">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="px-4 text-muted-foreground">
                      Cliente
                    </TableHead>
                    <TableHead className="px-4 text-muted-foreground">
                      Serviço
                    </TableHead>
                    <TableHead className="px-4 text-muted-foreground">
                      Data e hora
                    </TableHead>
                    <TableHead className="px-4 text-muted-foreground">
                      Status
                    </TableHead>
                    <TableHead className="px-4 text-right text-muted-foreground">
                      <span className="sr-only">Ações</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visible.map((reservation) => (
                    <TableRow key={reservation.id} className="h-14">
                      <TableCell className="max-w-56 px-4">
                        <p className="truncate font-medium">
                          {reservation.clienteNome}
                        </p>
                        <p className="truncate text-sm text-muted-foreground">
                          {reservation.clienteEmail}
                        </p>
                      </TableCell>
                      <TableCell className="max-w-48 px-4">
                        <p className="truncate">{serviceLabel(reservation)}</p>
                      </TableCell>
                      <TableCell className="px-4 font-mono">
                        <DateText
                          date={reservation.Schedule?.data}
                          time={reservation.Schedule?.hora}
                        />
                      </TableCell>
                      <TableCell className="max-w-56 px-4">
                        <StatusBadge status={reservation.status} />
                        {reservation.status === "cancelada" &&
                          reservation.motivoRecusa && (
                            <p
                              className="mt-1 truncate text-sm text-muted-foreground"
                              title={reservation.motivoRecusa}
                            >
                              {reservation.motivoRecusa}
                            </p>
                          )}
                      </TableCell>
                      <TableCell className="px-4">
                        <div className="flex justify-end">
                          {renderActions(reservation, false)}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <ul className="flex flex-col gap-3 md:hidden">
              {visible.map((reservation) => (
                <li
                  key={reservation.id}
                  className="flex flex-col gap-3 rounded-xl p-4 ring-1 ring-foreground/10"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <p className="truncate font-medium">
                        {reservation.clienteNome}
                      </p>
                      <p className="truncate text-sm text-muted-foreground">
                        {reservation.clienteEmail}
                      </p>
                    </div>
                    <StatusBadge status={reservation.status} />
                  </div>
                  <div className="space-y-1 text-sm">
                    <p>{serviceLabel(reservation)}</p>
                    <p className="text-muted-foreground">
                      <DateText
                        date={reservation.Schedule?.data}
                        time={reservation.Schedule?.hora}
                        className="font-mono"
                      />
                    </p>
                    {reservation.status === "cancelada" &&
                      reservation.motivoRecusa && (
                        <p className="text-muted-foreground">
                          Motivo: {reservation.motivoRecusa}
                        </p>
                      )}
                  </div>
                  {renderActions(reservation, true)}
                </li>
              ))}
            </ul>
          </>
        )}

        {data.totalPages > 1 && (
          <nav
            aria-label="Paginação"
            className="flex items-center justify-between gap-3"
          >
            <Button
              type="button"
              variant="outline"
              className="h-11 md:h-8"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeftIcon strokeWidth={1.75} aria-hidden="true" />
              Anterior
            </Button>
            <p className="text-sm text-muted-foreground" aria-live="polite">
              Página <span className="tabular-nums">{data.page}</span> de{" "}
              <span className="tabular-nums">{data.totalPages}</span>
            </p>
            <Button
              type="button"
              variant="outline"
              className="h-11 md:h-8"
              disabled={page >= data.totalPages}
              onClick={() => setPage(page + 1)}
            >
              Próxima
              <ChevronRightIcon strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </nav>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Reservas"
        description="Aprove ou cancele as reservas feitas pelos seus clientes."
      />
      {renderContent()}
      <ApproveReservationDialog
        reservation={approveTarget}
        open={approveOpen}
        onOpenChange={setApproveOpen}
      />
      <RejectReservationDialog
        reservation={rejectTarget}
        open={rejectOpen}
        onOpenChange={setRejectOpen}
      />
    </div>
  );
}
