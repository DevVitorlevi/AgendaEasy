"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon, XIcon } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/text-area";
import { useUpdateReservation } from "@/hooks/useReservations";
import { formatDate, formatTime } from "@/lib/format";
import {
  reservationAdminSchema,
  type ReservationAdminSchema,
} from "@/lib/validations/reservation-admin.schema";
import type { Reservation } from "@/types/api";

interface RejectReservationDialogProps {
  reservation: Reservation | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DEFAULT_VALUES: ReservationAdminSchema = {
  status: "cancelada",
  motivoRecusa: "",
};

export function RejectReservationDialog({
  reservation,
  open,
  onOpenChange,
}: RejectReservationDialogProps) {
  const { mutate, isPending } = useUpdateReservation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReservationAdminSchema>({
    resolver: zodResolver(reservationAdminSchema),
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    if (open) {
      reset(DEFAULT_VALUES);
    }
  }, [open, reset]);

  function onSubmit(values: ReservationAdminSchema) {
    if (!reservation) {
      return;
    }

    mutate(
      { id: reservation.id, values },
      { onSuccess: () => onOpenChange(false) },
    );
  }

  const schedule = reservation?.Schedule;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] sm:max-w-md"
      >
        <DialogHeader className="pr-12">
          <DialogTitle>Cancelar reserva</DialogTitle>
          <DialogDescription>
            {reservation && schedule
              ? `Reserva de ${reservation.clienteNome} para ${formatDate(schedule.data)} às ${formatTime(schedule.hora)}. O horário voltará a ficar livre.`
              : "O horário voltará a ficar livre."}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-4"
        >
          <div className="space-y-2">
            <Label htmlFor="reservation-motivo">Motivo do cancelamento</Label>
            <Textarea
              id="reservation-motivo"
              rows={4}
              aria-invalid={Boolean(errors.motivoRecusa)}
              aria-describedby={
                errors.motivoRecusa ? "reservation-motivo-error" : undefined
              }
              {...register("motivoRecusa")}
            />
            {errors.motivoRecusa && (
              <p
                id="reservation-motivo-error"
                role="alert"
                className="text-sm text-destructive"
              >
                {errors.motivoRecusa.message}
              </p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              size="xl"
              disabled={isPending}
              onClick={() => onOpenChange(false)}
            >
              Voltar
            </Button>
            <Button
              type="submit"
              variant="destructive"
              size="xl"
              disabled={isPending}
              aria-busy={isPending}
            >
              {isPending && (
                <Loader2Icon
                  strokeWidth={1.75}
                  className="animate-spin"
                  aria-hidden="true"
                />
              )}
              Cancelar reserva
            </Button>
          </DialogFooter>
        </form>

        <DialogClose
          render={
            <Button
              type="button"
              variant="ghost"
              className="absolute top-2 right-2 size-11 md:size-8"
              aria-label="Fechar"
            />
          }
        >
          <XIcon strokeWidth={1.75} aria-hidden="true" />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
