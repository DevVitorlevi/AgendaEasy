"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { CheckIcon } from "lucide-react";

import {
  BookingSummary,
  type BookingSummaryData,
} from "@/components/features/booking/BookingSummary";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Reservation } from "@/types/api";

interface BookingSuccessProps {
  reservation: Reservation;
  data: BookingSummaryData;
}

export function BookingSuccess({ reservation, data }: BookingSuccessProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <span
          aria-hidden="true"
          className="flex size-14 items-center justify-center rounded-full bg-success text-primary-foreground duration-300 animate-in zoom-in-50 fade-in motion-reduce:zoom-in-100"
        >
          <CheckIcon strokeWidth={2} className="size-7" />
        </span>

        <div className="flex flex-col gap-2">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="font-heading text-3xl font-semibold tracking-tight outline-none md:text-4xl"
          >
            Reserva enviada
          </h1>
          <p className="text-muted-foreground">
            O link para consultar ou cancelar foi enviado para{" "}
            <span className="font-medium break-all text-foreground">
              {reservation.clienteEmail}
            </span>
            . Se não chegar, use o botão abaixo.
          </p>
        </div>
      </div>

      <BookingSummary data={data} />

      <Link
        href={`/reservas/${encodeURIComponent(reservation.cancelToken)}`}
        className={cn(buttonVariants({ variant: "cta", size: "xl" }), "w-full")}
      >
        Ver minha reserva
      </Link>
    </div>
  );
}
