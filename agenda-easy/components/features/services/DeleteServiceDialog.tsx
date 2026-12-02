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
import { useDeleteService } from "@/hooks/useServices";
import type { Service } from "@/types/api";

interface DeleteServiceDialogProps {
  service: Service | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: () => void;
}

export function DeleteServiceDialog({
  service,
  open,
  onOpenChange,
  onDeleted,
}: DeleteServiceDialogProps) {
  const { mutate, isPending } = useDeleteService();

  function handleConfirm() {
    if (!service) {
      return;
    }

    mutate(service.id, {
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
          <AlertDialogTitle>Excluir serviço?</AlertDialogTitle>
          <AlertDialogDescription>
            {service
              ? `“${service.nome}” será removido e deixará de aparecer para novas reservas. Essa ação não pode ser desfeita.`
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
            Excluir serviço
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
