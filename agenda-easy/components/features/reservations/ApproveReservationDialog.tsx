"use client";

import { Loader2Icon } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useUpdateReservation } from "@/hooks/useReservations";
import { formatDate, formatTime } from "@/lib/format";
import type { Reservation } from "@/types/api";

interface ApproveReservationDialogProps {
  reservation: Reservation | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ApproveReservationDialog({
  reservation,
  open,
  onOpenChange,
}: ApproveReservationDialogProps) {
  const { mutate, isPending } = useUpdateReservation();

  function handleConfirm() {
    if (!reservation) {
      return;
    }

    mutate(
      { id: reservation.id, values: { status: "aprovada" } },
      { onSuccess: () => onOpenChange(false) },
    );
  }

  const schedule = reservation?.Schedule;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Aprovar reserva?</AlertDialogTitle>
          <AlertDialogDescription>
            {reservation && schedule
              ? `A reserva de ${reservation.clienteNome} para ${formatDate(schedule.data)} às ${formatTime(schedule.hora)} será marcada como aprovada.`
              : "A reserva será marcada como aprovada."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="h-11 md:h-8" disabled={isPending}>
            Voltar
          </AlertDialogCancel>
          <AlertDialogAction
            type="button"
            className="h-11 md:h-8"
            disabled={isPending}
            onClick={handleConfirm}
          >
            {isPending && (
              <Loader2Icon
                strokeWidth={1.75}
                className="animate-spin"
                aria-hidden="true"
              />
            )}
            Aprovar reserva
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
