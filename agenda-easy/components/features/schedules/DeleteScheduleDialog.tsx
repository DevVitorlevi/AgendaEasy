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
import { useDeleteSchedule } from "@/hooks/useSchedules";
import { formatDate, formatTime } from "@/lib/format";
import type { Schedule } from "@/types/api";

interface DeleteScheduleDialogProps {
  schedule: Schedule | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: () => void;
}

export function DeleteScheduleDialog({
  schedule,
  open,
  onOpenChange,
  onDeleted,
}: DeleteScheduleDialogProps) {
  const { mutate, isPending } = useDeleteSchedule();

  function handleConfirm() {
    if (!schedule) {
      return;
    }

    mutate(schedule.id, {
      onSuccess: () => {
        onOpenChange(false);
        onDeleted();
      },
    });
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir horário?</AlertDialogTitle>
          <AlertDialogDescription>
            {schedule
              ? `O horário de ${formatDate(schedule.data)} às ${formatTime(schedule.hora)} deixará de aparecer para novas reservas. Essa ação não pode ser desfeita.`
              : "Essa ação não pode ser desfeita."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="h-11 md:h-8" disabled={isPending}>
            Cancelar
          </AlertDialogCancel>
          <AlertDialogAction
            type="button"
            variant="destructive"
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
            Excluir horário
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
