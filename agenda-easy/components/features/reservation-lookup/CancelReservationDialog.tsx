"use client";

import { useState } from "react";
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
import { ApiError } from "@/lib/api/client";

interface CancelReservationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => Promise<void>;
}

const FALLBACK_ERROR = "Não foi possível cancelar. Tente novamente.";

export function CancelReservationDialog({
  open,
  onOpenChange,
  onConfirm,
}: CancelReservationDialogProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleOpenChange(next: boolean) {
    if (pending) return;
    if (!next) setError(null);
    onOpenChange(next);
  }

  async function handleConfirm() {
    setPending(true);
    setError(null);

    try {
      await onConfirm();
      onOpenChange(false);
    } catch (caught: unknown) {
      setError(caught instanceof ApiError ? caught.message : FALLBACK_ERROR);
    } finally {
      setPending(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Cancelar esta reserva?</AlertDialogTitle>
          <AlertDialogDescription>
            O horário será liberado para outras pessoas. Essa ação não pode ser
            desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel size="xl" disabled={pending}>
            Manter reserva
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            size="xl"
            disabled={pending}
            onClick={handleConfirm}
          >
            {pending && (
              <Loader2Icon
                strokeWidth={1.75}
                className="animate-spin"
                aria-hidden="true"
              />
            )}
            Cancelar reserva
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
