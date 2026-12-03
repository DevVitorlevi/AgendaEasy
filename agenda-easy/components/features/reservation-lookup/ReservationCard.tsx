"use client";

import { useState } from "react";
import { CircleXIcon } from "lucide-react";

import { CancelReservationDialog } from "@/components/features/reservation-lookup/CancelReservationDialog";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { formatDate, formatPrice, formatTime } from "@/lib/format";
import type { Reservation } from "@/types/api";

interface ReservationCardProps {
  reservation: Reservation;
  onCancel: () => Promise<void>;
}

interface DetailProps {
  label: string;
  children: React.ReactNode;
}

function Detail({ label, children }: DetailProps) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-base font-medium">{children}</dd>
    </div>
  );
}

export function ReservationCard({
  reservation,
  onCancel,
}: ReservationCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  const schedule = reservation.Schedule;
  const service = schedule?.service;
  const isCancelled = reservation.status === "cancelada";

  return (
    <section
      aria-label="Detalhes da reserva"
      className="flex flex-col gap-5 rounded-xl bg-card p-4 ring-1 ring-foreground/10 md:p-6"
    >
      <div role="status">
        <StatusBadge status={reservation.status} size="lg" />
      </div>

      <dl className="flex flex-col gap-4">
        <Detail label="Serviço">{service?.nome ?? "—"}</Detail>
        <Detail label="Data e hora">
          <span className="font-mono tabular-nums">
            {formatDate(schedule?.data)} às {formatTime(schedule?.hora)}
          </span>
        </Detail>
        <Detail label="Preço">
          <span className="font-mono tabular-nums">
            {formatPrice(service?.preco)}
          </span>
        </Detail>
        <Detail label="Nome">{reservation.clienteNome}</Detail>
        {isCancelled && reservation.motivoRecusa && (
          <Detail label="Motivo do cancelamento">
            {reservation.motivoRecusa}
          </Detail>
        )}
      </dl>

      {isCancelled ? (
        <p className="text-sm text-muted-foreground">
          Esta reserva foi cancelada e o horário foi liberado.
        </p>
      ) : (
        <Button
          type="button"
          variant="destructive"
          size="xl"
          className="w-full"
          onClick={() => setDialogOpen(true)}
        >
          <CircleXIcon strokeWidth={1.75} aria-hidden="true" />
          Cancelar reserva
        </Button>
      )}

      <CancelReservationDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onConfirm={onCancel}
      />
    </section>
  );
}
