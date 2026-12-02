"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/text-area";
import { useCreateService, useUpdateService } from "@/hooks/useServices";
import {
  serviceSchema,
  type ServiceSchema,
} from "@/lib/validations/service.schema";
import type { Service } from "@/types/api";

interface ServiceFormProps {
  service: Service | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export function ServiceForm({
  service,
  onSuccess,
  onCancel,
}: ServiceFormProps) {
  const createService = useCreateService();
  const updateService = useUpdateService();
  const isPending = createService.isPending || updateService.isPending;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ServiceSchema>({
    resolver: zodResolver(serviceSchema),
    defaultValues: service
      ? {
          nome: service.nome,
          descricao: service.descricao ?? "",
          duracao: service.duracao,
          preco: Number(service.preco),
        }
      : { nome: "", descricao: "" },
  });

  function onSubmit(values: ServiceSchema) {
    if (service) {
      updateService.mutate({ id: service.id, values }, { onSuccess });
      return;
    }

    createService.mutate(values, { onSuccess });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex min-h-0 flex-col gap-4"
    >
      <div className="-mx-1 flex-1 space-y-5 overflow-y-auto px-1 pb-1">
        <div className="space-y-2">
          <Label htmlFor="service-nome">Nome</Label>
          <Input
            id="service-nome"
            autoComplete="off"
            placeholder="Ex.: Corte de cabelo"
            aria-invalid={Boolean(errors.nome)}
            aria-describedby={errors.nome ? "service-nome-error" : undefined}
            {...register("nome")}
          />
          {errors.nome && (
            <p id="service-nome-error" className="text-sm text-destructive">
              {errors.nome.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="service-descricao">Descrição (opcional)</Label>
          <Textarea
            id="service-descricao"
            aria-invalid={Boolean(errors.descricao)}
            aria-describedby={
              errors.descricao ? "service-descricao-error" : undefined
            }
            {...register("descricao")}
          />
          {errors.descricao && (
            <p
              id="service-descricao-error"
              className="text-sm text-destructive"
            >
              {errors.descricao.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="service-duracao">Duração (minutos)</Label>
          <Input
            id="service-duracao"
            type="number"
            inputMode="numeric"
            min={5}
            max={480}
            step={1}
            className="font-mono tabular-nums"
            aria-invalid={Boolean(errors.duracao)}
            aria-describedby={
              errors.duracao ? "service-duracao-error" : undefined
            }
            {...register("duracao", { valueAsNumber: true })}
          />
          {errors.duracao && (
            <p id="service-duracao-error" className="text-sm text-destructive">
              {errors.duracao.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="service-preco">Preço (R$)</Label>
          <Input
            id="service-preco"
            type="number"
            inputMode="decimal"
            min={0}
            step="0.01"
            className="font-mono tabular-nums"
            aria-invalid={Boolean(errors.preco)}
            aria-describedby={errors.preco ? "service-preco-error" : undefined}
            {...register("preco", { valueAsNumber: true })}
          />
          {errors.preco && (
            <p id="service-preco-error" className="text-sm text-destructive">
              {errors.preco.message}
            </p>
          )}
        </div>
      </div>

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          size="xl"
          disabled={isPending}
          onClick={onCancel}
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          variant="cta"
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
          {service ? "Salvar alterações" : "Criar serviço"}
        </Button>
      </DialogFooter>
    </form>
  );
}
