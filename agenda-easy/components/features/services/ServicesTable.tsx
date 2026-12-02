"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ListChecksIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react";
import { useState } from "react";

import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { PageHeader } from "@/components/shared/PageHeader";
import { PriceText } from "@/components/shared/PriceText";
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
import { useServices } from "@/hooks/useServices";
import { formatDuration } from "@/lib/format";
import type { Service } from "@/types/api";

import { DeleteServiceDialog } from "./DeleteServiceDialog";
import { ServiceDialog } from "./ServiceDialog";

function ServicesSkeleton() {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">Carregando serviços…</span>
      <div className="hidden flex-col gap-2 md:flex">
        <Skeleton className="h-10" />
        <Skeleton className="h-14" />
        <Skeleton className="h-14" />
        <Skeleton className="h-14" />
        <Skeleton className="h-14" />
        <Skeleton className="h-14" />
      </div>
      <div className="flex flex-col gap-3 md:hidden">
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-28 rounded-xl" />
      </div>
    </div>
  );
}

export function ServicesTable() {
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<Service | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [formTarget, setFormTarget] = useState<Service | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const { data, isPending, isError, error, refetch } = useServices(page);

  function requestDelete(service: Service) {
    setDeleteTarget(service);
    setDeleteOpen(true);
  }

  function openCreate() {
    setFormTarget(null);
    setFormOpen(true);
  }

  function openEdit(service: Service) {
    setFormTarget(service);
    setFormOpen(true);
  }

  // Excluiu o único item de uma página > 1: volta uma página.
  function handleDeleted() {
    if (data && data.services.length === 1 && page > 1) {
      setPage(page - 1);
    }
  }

  function renderCreateButton() {
    return (
      <Button type="button" variant="cta" size="xl" onClick={openCreate}>
        <PlusIcon strokeWidth={1.75} aria-hidden="true" />
        Novo serviço
      </Button>
    );
  }

  function renderActions(service: Service) {
    return (
      <div className="flex shrink-0 items-center gap-1">
        <Button
          type="button"
          variant="ghost"
          className="size-11 md:size-8"
          aria-label={`Editar serviço ${service.nome}`}
          onClick={() => openEdit(service)}
        >
          <PencilIcon strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="size-11 md:size-8"
          aria-label={`Excluir serviço ${service.nome}`}
          onClick={() => requestDelete(service)}
        >
          <Trash2Icon strokeWidth={1.75} aria-hidden="true" />
        </Button>
      </div>
    );
  }

  function renderContent() {
    if (isPending) {
      return <ServicesSkeleton />;
    }

    if (isError) {
      return (
        <ErrorState
          title="Não foi possível carregar os serviços"
          description={error.message}
          onRetry={() => void refetch()}
        />
      );
    }

    if (data.services.length === 0) {
      return (
        <EmptyState
          icon={ListChecksIcon}
          title="Nenhum serviço cadastrado"
          description="Cadastre o primeiro serviço para liberar horários e receber reservas."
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
                  Duração
                </TableHead>
                <TableHead className="px-4 text-muted-foreground">
                  Preço
                </TableHead>
                <TableHead className="px-4 text-right text-muted-foreground">
                  <span className="sr-only">Ações</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.services.map((service) => (
                <TableRow key={service.id} className="h-14">
                  <TableCell className="max-w-sm px-4">
                    <p className="truncate font-medium">{service.nome}</p>
                    {service.descricao && (
                      <p className="truncate text-sm text-muted-foreground">
                        {service.descricao}
                      </p>
                    )}
                  </TableCell>
                  <TableCell className="px-4 font-mono tabular-nums">
                    {formatDuration(service.duracao)}
                  </TableCell>
                  <TableCell className="px-4">
                    <PriceText value={service.preco} />
                  </TableCell>
                  <TableCell className="px-4">
                    <div className="flex justify-end">
                      {renderActions(service)}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <ul className="flex flex-col gap-3 md:hidden">
          {data.services.map((service) => (
            <li
              key={service.id}
              className="flex items-start justify-between gap-3 rounded-xl p-4 ring-1 ring-foreground/10"
            >
              <div className="min-w-0 space-y-1">
                <p className="font-medium">{service.nome}</p>
                {service.descricao && (
                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {service.descricao}
                  </p>
                )}
                <p className="pt-1 text-sm text-muted-foreground">
                  <span className="font-mono tabular-nums">
                    {formatDuration(service.duracao)}
                  </span>
                  {" · "}
                  <PriceText
                    value={service.preco}
                    className="text-foreground"
                  />
                </p>
              </div>
              {renderActions(service)}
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

  const isEmpty = data?.services.length === 0;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Serviços"
        description="Cadastre e gerencie o que seu negócio oferece."
        action={isEmpty ? undefined : renderCreateButton()}
      />
      {renderContent()}
      <DeleteServiceDialog
        service={deleteTarget}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onDeleted={handleDeleted}
      />
      <ServiceDialog
        service={formTarget}
        open={formOpen}
        onOpenChange={setFormOpen}
      />
    </div>
  );
}
