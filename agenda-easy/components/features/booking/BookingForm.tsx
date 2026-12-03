"use client";

import { Loader2Icon } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ApiError } from "@/lib/api/client";
import { createReservation } from "@/lib/api/public-reservations";
import { reservationSchema } from "@/lib/validations/reservation.schema";
import type { Reservation } from "@/types/api";

interface FormValues {
  clienteNome: string;
  clienteEmail: string;
}

interface BookingFormProps {
  scheduleId: number;
  onSuccess: (reservation: Reservation) => void;
  onError: (message: string | null) => void;
}

const FALLBACK_ERROR =
  "Não foi possível confirmar a reserva. Tente novamente em instantes.";

export function BookingForm({
  scheduleId,
  onSuccess,
  onError,
}: BookingFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: { clienteNome: "", clienteEmail: "" },
  });

  async function onSubmit(values: FormValues) {
    onError(null);

    const parsed = reservationSchema.safeParse({ scheduleId, ...values });

    if (!parsed.success) {
      let focused = false;

      for (const issue of parsed.error.issues) {
        const field = issue.path[0];

        if (field === "clienteNome" || field === "clienteEmail") {
          setError(
            field,
            { message: issue.message },
            { shouldFocus: !focused },
          );
          focused = true;
        } else {
          onError(issue.message);
        }
      }

      return;
    }

    try {
      onSuccess(await createReservation(parsed.data));
    } catch (error) {
      onError(error instanceof ApiError ? error.message : FALLBACK_ERROR);
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5"
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="clienteNome">Nome</Label>
        <Input
          id="clienteNome"
          type="text"
          autoComplete="name"
          aria-invalid={errors.clienteNome ? true : undefined}
          aria-describedby={errors.clienteNome ? "clienteNome-erro" : undefined}
          {...register("clienteNome", {
            onChange: () => clearErrors("clienteNome"),
          })}
        />
        {errors.clienteNome && (
          <p id="clienteNome-erro" className="text-sm text-destructive">
            {errors.clienteNome.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="clienteEmail">E-mail</Label>
        <Input
          id="clienteEmail"
          type="email"
          inputMode="email"
          autoComplete="email"
          aria-invalid={errors.clienteEmail ? true : undefined}
          aria-describedby={
            errors.clienteEmail ? "clienteEmail-erro" : "clienteEmail-ajuda"
          }
          {...register("clienteEmail", {
            onChange: () => clearErrors("clienteEmail"),
          })}
        />
        {errors.clienteEmail ? (
          <p id="clienteEmail-erro" className="text-sm text-destructive">
            {errors.clienteEmail.message}
          </p>
        ) : (
          <p id="clienteEmail-ajuda" className="text-sm text-muted-foreground">
            Enviaremos o link para consultar ou cancelar a reserva.
          </p>
        )}
      </div>

      <div className="sticky bottom-0 -mx-4 border-t border-border bg-background px-4 py-3 md:static md:mx-0 md:border-0 md:p-0">
        <Button
          type="submit"
          variant="cta"
          size="xl"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting && (
            <Loader2Icon className="animate-spin" aria-hidden="true" />
          )}
          Confirmar reserva
        </Button>
      </div>
    </form>
  );
}
