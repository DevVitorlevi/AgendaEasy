"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format, parseISO, startOfDay } from "date-fns";

import { formatDate } from "@/lib/format";
import { CalendarIcon, Loader2Icon, PlusIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateSchedules } from "@/hooks/useSchedules";
import { useServices } from "@/hooks/useServices";
import {
  scheduleSchema,
  type ScheduleSchema,
} from "@/lib/validations/schedule.schema";

interface ScheduleFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export function ScheduleForm({ onSuccess, onCancel }: ScheduleFormProps) {
  const createSchedules = useCreateSchedules();
  const services = useServices(1);
  const isPending = createSchedules.isPending;

  const [calendarOpen, setCalendarOpen] = useState(false);
  const [draftTime, setDraftTime] = useState("");
  const [draftError, setDraftError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ScheduleSchema>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: { data: "", horas: [] },
  });

  const horas = watch("horas");

  function addTime() {
    if (!TIME_PATTERN.test(draftTime)) {
      setDraftError("Informe um horário válido.");
      return;
    }

    if (horas.includes(draftTime)) {
      setDraftError("Esse horário já foi adicionado.");
      return;
    }

    setValue("horas", [...horas, draftTime].sort(), { shouldValidate: true });
    setDraftTime("");
    setDraftError(null);
  }

  function removeTime(time: string) {
    setValue(
      "horas",
      horas.filter((item) => item !== time),
      { shouldValidate: true },
    );
  }

  function onSubmit(values: ScheduleSchema) {
    createSchedules.mutate(values, { onSuccess });
  }

  const serviceList = services.data?.services ?? [];

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex min-h-0 flex-col gap-4"
    >
      <div className="-mx-1 flex-1 space-y-5 overflow-y-auto px-1 pb-1">
        <div className="space-y-2">
          <Label htmlFor="schedule-service">Serviço</Label>
          {services.isPending ? (
            <p role="status" className="text-sm text-muted-foreground">
              Carregando serviços…
            </p>
          ) : services.isError ? (
            <div role="alert" className="space-y-2 text-sm">
              <p className="text-destructive">
                Não foi possível carregar os serviços.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => void services.refetch()}
              >
                Tentar de novo
              </Button>
            </div>
          ) : serviceList.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Você ainda não tem serviços.{" "}
              <Link
                href="/dashboard/servicos"
                className="text-primary underline underline-offset-4"
              >
                Cadastre um serviço
              </Link>{" "}
              antes de criar horários.
            </p>
          ) : (
            <Controller
              control={control}
              name="serviceId"
              render={({ field }) => (
                <Select
                  items={serviceList.map((service) => ({
                    value: String(service.id),
                    label: service.nome,
                  }))}
                  value={field.value ? String(field.value) : null}
                  onValueChange={(value) =>
                    field.onChange(value ? Number(value) : undefined)
                  }
                >
                  <SelectTrigger
                    id="schedule-service"
                    className="w-full"
                    aria-invalid={Boolean(errors.serviceId)}
                    aria-describedby={
                      errors.serviceId ? "schedule-service-error" : undefined
                    }
                  >
                    <SelectValue placeholder="Selecione um serviço" />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    {serviceList.map((service) => (
                      <SelectItem key={service.id} value={String(service.id)}>
                        {service.nome}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          )}
          {errors.serviceId && (
            <p id="schedule-service-error" className="text-sm text-destructive">
              {errors.serviceId.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="schedule-data">Data</Label>
          <Controller
            control={control}
            name="data"
            render={({ field }) => (
              <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                <PopoverTrigger
                  render={
                    <Button
                      id="schedule-data"
                      type="button"
                      variant="outline"
                      className="h-11 w-full justify-start font-normal md:h-10"
                      aria-invalid={Boolean(errors.data)}
                      aria-describedby={
                        errors.data ? "schedule-data-error" : undefined
                      }
                    />
                  }
                >
                  <CalendarIcon strokeWidth={1.75} aria-hidden="true" />
                  {field.value ? (
                    <span className="font-mono tabular-nums">
                      {formatDate(field.value)}
                    </span>
                  ) : (
                    <span className="text-muted-foreground">
                      Selecione a data
                    </span>
                  )}
                </PopoverTrigger>
                <PopoverContent align="start" className="w-auto p-0">
                  <Calendar
                    mode="single"
                    className="[--cell-size:--spacing(10)]"
                    selected={field.value ? parseISO(field.value) : undefined}
                    onSelect={(date) => {
                      if (!date) return;
                      field.onChange(format(date, "yyyy-MM-dd"));
                      setCalendarOpen(false);
                    }}
                    disabled={{ before: startOfDay(new Date()) }}
                    defaultMonth={
                      field.value ? parseISO(field.value) : undefined
                    }
                  />
                </PopoverContent>
              </Popover>
            )}
          />
          {errors.data && (
            <p id="schedule-data-error" className="text-sm text-destructive">
              {errors.data.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="schedule-hora">Horários</Label>
          <div className="flex gap-2">
            <Input
              id="schedule-hora"
              type="time"
              step={60}
              value={draftTime}
              className="font-mono tabular-nums"
              aria-invalid={Boolean(draftError)}
              aria-describedby={
                draftError ? "schedule-hora-draft-error" : "schedule-hora-hint"
              }
              onChange={(event) => {
                setDraftTime(event.target.value);
                setDraftError(null);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addTime();
                }
              }}
            />
            <Button
              type="button"
              variant="secondary"
              className="h-11 md:h-10"
              onClick={addTime}
            >
              <PlusIcon strokeWidth={1.75} aria-hidden="true" />
              Adicionar
            </Button>
          </div>
          {draftError ? (
            <p
              id="schedule-hora-draft-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {draftError}
            </p>
          ) : (
            <p
              id="schedule-hora-hint"
              className="text-sm text-muted-foreground"
            >
              Adicione um ou mais horários para o mesmo dia.
            </p>
          )}

          {horas.length > 0 && (
            <ul
              className="flex flex-wrap gap-2 pt-1"
              aria-label="Horários adicionados"
            >
              {horas.map((hora) => (
                <li
                  key={hora}
                  className="flex items-center gap-1 rounded-full bg-secondary py-1 pr-1 pl-3 text-sm text-secondary-foreground"
                >
                  <span className="font-mono tabular-nums">{hora}</span>
                  <button
                    type="button"
                    onClick={() => removeTime(hora)}
                    aria-label={`Remover horário ${hora}`}
                    className="flex size-11 items-center justify-center rounded-full outline-none hover:bg-foreground/10 focus-visible:ring-3 focus-visible:ring-ring/50 md:size-8"
                  >
                    <XIcon
                      className="size-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {errors.horas && (
            <p
              id="schedule-horas-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {errors.horas.message ?? errors.horas.root?.message}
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
          disabled={isPending || serviceList.length === 0}
          aria-busy={isPending}
        >
          {isPending && (
            <Loader2Icon
              strokeWidth={1.75}
              className="animate-spin"
              aria-hidden="true"
            />
          )}
          {horas.length > 1
            ? `Criar ${horas.length} horários`
            : "Criar horário"}
        </Button>
      </DialogFooter>
    </form>
  );
}
