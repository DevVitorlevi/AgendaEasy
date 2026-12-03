"use client";

import { XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { ScheduleForm } from "./ScheduleForm";

interface ScheduleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ScheduleDialog({ open, onOpenChange }: ScheduleDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] grid-rows-[auto_minmax(0,1fr)] sm:max-w-md"
      >
        <DialogHeader className="pr-12">
          <DialogTitle>Novo horário</DialogTitle>
          <DialogDescription>
            Escolha o serviço, a data e os horários livres para reserva.
          </DialogDescription>
        </DialogHeader>

        <ScheduleForm
          onSuccess={() => onOpenChange(false)}
          onCancel={() => onOpenChange(false)}
        />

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
