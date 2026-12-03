"use client";

import {
  CalendarClockIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react";
import { useState } from "react";

import { DateText } from "@/components/shared/DateText";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { PageHeader } from "@/components/shared/PageHeader";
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
import { useSchedules } from "@/hooks/useSchedules";
import type { Schedule } from "@/types/api";

import { DeleteScheduleDialog } from "./DeleteScheduleDialog";
import { ScheduleDialog } from "./ScheduleDialog";

function SchedulesSkeleton() {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">Carregando horários…</span>
      <div className="hidden flex-col gap-2 md:flex">
        <Skeleton className="h-10" />
        <Skeleton className="h-14" />
        <Skeleton className="h-14" />
        <Skeleton className="h-14" />
        <Skeleton className="h-14" />
        <Skeleton className="h-14" />
      </div>
      <div className="flex flex-col gap-3 md:hidden">
        <Skeleton className="h-24 rounded-xl" />
        <Skeleton className="h-24 rounded-xl" />
        <Skeleton className="h-24 rounded-xl" />
      </div>
    </div>
  );
}

function serviceLabel(schedule: Schedule): string {
  return schedule.service?.nome ?? `Serviço #${schedule.serviceId}`;
}

export function SchedulesList() {
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<Schedule | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  const { data, isPending, isError, error, refetch } = useSchedules(page);

  function requestDelete(schedule: Schedule) {
    setDeleteTarget(schedule);
    setDeleteOpen(true);
  }

  function handleDeleted() {
    if (data && data.horarios.length === 1 && page > 1) {
      setPage(page - 1);
    }
  }

  function renderCreateButton() {
    return (
      <Button
        type="button"
        variant="cta"
        size="xl"
        onClick={() => setFormOpen(true)}
      >
        <PlusIcon strokeWidth={1.75} aria-hidden="true" />
        Novo horário
      </Button>
    );
  }

  function renderDeleteButton(schedule: Schedule) {
    return (
      <Button
        type="button"
        variant="ghost"
        className="size-11 md:size-8"
        aria-label={`Excluir horário de ${serviceLabel(schedule)}`}
        onClick={() => requestDelete(schedule)}
      >
        <Trash2Icon strokeWidth={1.75} aria-hidden="true" />
      </Button>
    );
  }

  function renderContent() {
    if (isPending) {
      return <SchedulesSkeleton />;
    }

    if (isError) {
      return (
        <ErrorState
          title="Não foi possível carregar os horários"
          description={error.message}
          onRetry={() => void refetch()}
        />
      );
    }

    if (data.horarios.length === 0) {
      return (
        <EmptyState
          icon={CalendarClockIcon}
          title="Nenhum horário disponível"
          description="Crie horários livres para que seus clientes possam reservar."
          action={renderCreateButton()}
        />
      );
    }

    return (
      <div className="flex flex-col gap-4">
        <div className="hidden rounded-xl ring-1 ring-foreground/10 md:block">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="px-4 text-muted-foreground">
                  Serviço
                </TableHead>
                <TableHead className="px-4 text-muted-foreground">
                  Data e hora
                </TableHead>
                <TableHead className="px-4 text-right text-muted-foreground">
                  <span className="sr-only">Ações</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.horarios.map((schedule) => (
                <TableRow key={schedule.id} className="h-14">
                  <TableCell className="max-w-sm px-4">
                    <p className="truncate font-medium">
                      {serviceLabel(schedule)}
                    </p>
                  </TableCell>
                  <TableCell className="px-4 font-mono">
                    <DateText date={schedule.data} time={schedule.hora} />
                  </TableCell>
                  <TableCell className="px-4">
                    <div className="flex justify-end">
                      {renderDeleteButton(schedule)}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <ul className="flex flex-col gap-3 md:hidden">
          {data.horarios.map((schedule) => (
            <li
              key={schedule.id}
              className="flex items-center justify-between gap-3 rounded-xl p-4 ring-1 ring-foreground/10"
            >
              <div className="min-w-0 space-y-1">
                <p className="font-medium">{serviceLabel(schedule)}</p>
                <p className="text-sm text-muted-foreground">
                  <DateText
                    date={schedule.data}
                    time={schedule.hora}
                    className="font-mono"
                  />
                </p>
              </div>
              {renderDeleteButton(schedule)}
            </li>
          ))}
        </ul>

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

  const isEmpty = data?.horarios.length === 0;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Horários"
        description="Crie e gerencie os horários livres abertos para reserva."
        action={isEmpty ? undefined : renderCreateButton()}
      />
      {renderContent()}
      <DeleteScheduleDialog
        schedule={deleteTarget}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onDeleted={handleDeleted}
      />
      <ScheduleDialog open={formOpen} onOpenChange={setFormOpen} />
    </div>
  );
}
