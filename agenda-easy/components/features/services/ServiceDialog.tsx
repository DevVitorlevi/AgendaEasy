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
import { useAuthStore } from "@/store/auth-store";
import type { Service } from "@/types/api";

import { ServiceForm } from "./ServiceForm";

interface ServiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  service: Service | null;
}

export function ServiceDialog({
  open,
  onOpenChange,
  service,
}: ServiceDialogProps) {
  // Os hooks de mutação exigem o usuário no store: só monta o form depois.
  const isHydrated = useAuthStore((state) => state.user !== null);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] grid-rows-[auto_minmax(0,1fr)] sm:max-w-md"
      >
        <DialogHeader className="pr-12">
          <DialogTitle>
            {service ? "Editar serviço" : "Novo serviço"}
          </DialogTitle>
          <DialogDescription>
            {service
              ? "Altere os dados e salve."
              : "Informe o que você oferece, quanto dura e quanto custa."}
          </DialogDescription>
        </DialogHeader>

        {isHydrated ? (
          <ServiceForm
            key={service?.id ?? "new"}
            service={service}
            onSuccess={() => onOpenChange(false)}
            onCancel={() => onOpenChange(false)}
          />
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            Identificando sua sessão…
          </p>
        )}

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
