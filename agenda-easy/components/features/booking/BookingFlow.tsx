"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, CircleAlertIcon } from "lucide-react";

import { BookingForm } from "@/components/features/booking/BookingForm";
import { BookingSuccess } from "@/components/features/booking/BookingSuccess";
import {
  BookingSummary,
  type BookingSummaryData,
} from "@/components/features/booking/BookingSummary";
import { StepIndicator } from "@/components/features/booking/StepIndicator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Reservation } from "@/types/api";

interface BookingFlowProps {
  data: BookingSummaryData;
}

export function BookingFlow({ data }: BookingFlowProps) {
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (error) {
      alertRef.current?.focus();
    }
  }, [error]);

  if (reservation) {
    return <BookingSuccess reservation={reservation} data={data} />;
  }

  return (
    <div className="flex flex-col gap-6">
      <StepIndicator current={3} />

      <Link
        href="/reservar"
        className={cn(
          buttonVariants({ variant: "ghost", size: "lg" }),
          "-ml-2 h-11 self-start md:h-9",
        )}
      >
        <ArrowLeftIcon strokeWidth={1.75} aria-hidden="true" />
        Voltar
      </Link>

      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
          Confirmar reserva
        </h1>
        <p className="text-muted-foreground">
          Confira o resumo e informe seus dados para confirmar.
        </p>
      </header>

      {error && (
        <Alert
          ref={alertRef}
          tabIndex={-1}
          variant="destructive"
          className="outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <CircleAlertIcon strokeWidth={1.75} aria-hidden="true" />
          <AlertTitle>Não foi possível reservar</AlertTitle>
          <AlertDescription>
            <p>{error}</p>
            <Link
              href="/reservar"
              className="mt-1 inline-flex min-h-11 items-center"
            >
              Escolher outro horário
            </Link>
          </AlertDescription>
        </Alert>
      )}

      <BookingSummary data={data} />

      <BookingForm
        scheduleId={data.scheduleId}
        onSuccess={setReservation}
        onError={setError}
      />
    </div>
  );
}
