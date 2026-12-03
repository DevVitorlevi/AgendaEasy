"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format, parseISO, startOfDay } from "date-fns";
import { CalendarIcon, Loader2Icon, PlusIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Controller, useController, useForm } from "react-hook-form";

import { ErrorState } from "@/components/shared/ErrorState";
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
import { Skeleton } from "@/components/ui/skeleton";
import { useCreateSchedules } from "@/hooks/useSchedules";
import { useServices } from "@/hooks/useServices";
import { formatDate } from "@/lib/format";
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
  const [dateOpen, setDateOpen] = useState(false);
  const [timeValue, setTimeValue] = useState("");
  const [timeError, setTimeError] = useState<string | null>(null);

  const createSchedules = useCreateSchedules();
  const services = useServices(1);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitted },
  } = useForm<ScheduleSchema>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: { data: "", horas: [] },
  });

  const { field: serviceField } = useController({ control, name: "serviceId" });
  const { field: horasField } = useController({ control, name: "horas" });

  const options = (services.data?.services ?? []).map((service) => ({
    value: service.id,
    label: service.nome,
  }));
  const horas = horasField.value;
  const horasError =
    timeError ?? errors.horas?.message ?? errors.horas?.root?.message;

  function setHoras(next: string[]) {
    setValue("horas", next, {
      shouldDirty: true,
      shouldValidate: isSubmitted,
    });
  }

  function addTime() {
    if (!TIME_PATTERN.test(timeValue)) {
      setTimeError("Informe um horário válido.");
      return;
    }

    if (horas.includes(timeValue)) {
      setTimeError("Esse horário já foi adicionado.");
      return;
    }

    setHoras([...horas, timeValue].sort());
    setTimeValue("");
    setTimeError(null);
  }

  function removeTime(hora: string) {
    setHoras(horas.filter((item) => item !== hora));
  }

  function onSubmit(values: ScheduleSchema) {
    createSchedules.mutate(values, { onSuccess });
  }

  function renderServiceField() {
    if (services.isPending) {
      return (
        <div role="status" aria-busy="true">
          <span className="sr-only">Carregando serviços…</span>
          <Skeleton className="h-11 md:h-10" />
        </div>
      );
    }

    if (services.isError) {
      return (
        <ErrorState
          title="Não foi possível carregar os serviços"
          description={services.error.message}
          onRetry={() => void services.refetch()}
        />
      );
    }

    if (options.length === 0) {
      return (
        <p className="text-sm text-muted-foreground">
          Você ainda não tem serviços.{" "}
          <Link
            href="/dashboard/servicos"
            className="font-medium text-primary underline underline-offset-4"
          >
            Cadastre um serviço
          </Link>{" "}
          para criar horários.
        </p>
      );
    }

    return (
      <Select
        items={options}
        value={serviceField.value ?? null}
        onValueChange={(value) => serviceField.onChange(value ?? undefined)}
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
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }

  const canSubmit = options.length > 0 && !createSchedules.isPending;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex min-h-0 flex-col gap-4"
    >
      <div className="-mx-1 flex-1 space-y-5 overflow-y-auto px-1 pb-1">
        <div className="space-y-2">
          <Label htmlFor="schedule-service">Serviço</Label>
          {renderServiceField()}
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
              <Popover open={dateOpen} onOpenChange={setDateOpen}>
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
                  <span
                    className={
                      field.value ? "tabular-nums" : "text-muted-foreground"
                    }
                  >
                    {field.value ? formatDate(field.value) : "Selecione a data"}
                  </span>
                </PopoverTrigger>
                <PopoverContent align="start" className="w-auto p-0">
                  <Calendar
                    mode="single"
                    className="[--cell-size:--spacing(10)]"
                    selected={field.value ? parseISO(field.value) : undefined}
                    defaultMonth={
                      field.value ? parseISO(field.value) : undefined
                    }
                    disabled={{ before: startOfDay(new Date()) }}
                    onSelect={(date) => {
                      if (!date) {
                        return;
                      }

                      field.onChange(format(date, "yyyy-MM-dd"));
                      setDateOpen(false);
                    }}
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
          <Label htmlFor="schedule-hora">Horários do dia</Label>
          <div className="flex gap-2">
            <Input
              id="schedule-hora"
              type="time"
              value={timeValue}
              className="font-mono tabular-nums"
              aria-invalid={Boolean(horasError)}
              aria-describedby={
                horasError ? "schedule-horas-error" : "schedule-horas-hint"
              }
              onChange={(event) => {
                setTimeValue(event.target.value);
                setTimeError(null);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addTime();
                }
              }}
            />
            <Button type="button" variant="outline" size="xl" onClick={addTime}>
              <PlusIcon strokeWidth={1.75} aria-hidden="true" />
              Adicionar
            </Button>
          </div>
          {horasError ? (
            <p id="schedule-horas-error" className="text-sm text-destructive">
              {horasError}
            </p>
          ) : (
            <p
              id="schedule-horas-hint"
              className="text-sm text-muted-foreground"
            >
              Adicione quantos horários quiser para essa data.
            </p>
          )}
          {horas.length > 0 && (
            <ul
              aria-label="Horários adicionados"
              className="flex flex-wrap gap-2 pt-1"
            >
              {horas.map((hora) => (
                <li
                  key={hora}
                  className="flex items-center rounded-full bg-secondary pl-3 text-sm text-secondary-foreground"
                >
                  <span className="font-mono tabular-nums">{hora}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    className="size-11 rounded-full md:size-8"
                    aria-label={`Remover horário ${hora}`}
                    onClick={() => removeTime(hora)}
                  >
                    <XIcon strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          size="xl"
          disabled={createSchedules.isPending}
          onClick={onCancel}
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          variant="cta"
          size="xl"
          disabled={!canSubmit}
          aria-busy={createSchedules.isPending}
        >
          {createSchedules.isPending && (
            <Loader2Icon
              strokeWidth={1.75}
              className="animate-spin"
              aria-hidden="true"
            />
          )}
          Criar horários
        </Button>
      </DialogFooter>
    </form>
  );
}
