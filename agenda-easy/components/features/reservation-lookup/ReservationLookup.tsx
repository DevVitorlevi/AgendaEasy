"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SearchXIcon } from "lucide-react";
import { toast } from "sonner";

import { ReservationCard } from "@/components/features/reservation-lookup/ReservationCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiError } from "@/lib/api/client";
import {
  cancelReservationByToken,
  getReservationByToken,
} from "@/lib/api/public-reservations";
import { cn } from "@/lib/utils";
import type { Reservation } from "@/types/api";

interface ReservationLookupProps {
  cancelToken: string;
}

type LookupState =
  | { status: "loading" }
  | { status: "ready"; reservation: Reservation }
  | { status: "not-found" }
  | { status: "error" };

export function ReservationLookup({ cancelToken }: ReservationLookupProps) {
  const [state, setState] = useState<LookupState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    getReservationByToken(cancelToken)
      .then((reservation) => {
        if (active) setState({ status: "ready", reservation });
      })
      .catch((error: unknown) => {
        if (!active) return;
        setState(
          error instanceof ApiError && error.statusCode === 404
            ? { status: "not-found" }
            : { status: "error" },
        );
      });

    return () => {
      active = false;
    };
  }, [cancelToken, attempt]);

  function handleRetry() {
    setState({ status: "loading" });
    setAttempt((value) => value + 1);
  }

  async function handleCancel() {
    const updated = await cancelReservationByToken(cancelToken);

    setState((current) =>
      current.status === "ready"
        ? {
            status: "ready",
            reservation: {
              ...current.reservation,
              status: updated.status,
              motivoRecusa:
                updated.motivoRecusa ?? current.reservation.motivoRecusa,
              updatedAt: updated.updatedAt,
            },
          }
        : current,
    );
    toast.success("Reserva cancelada.");
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
          Minha reserva
        </h1>
        <p className="text-muted-foreground">
          Consulte os detalhes ou cancele o horário.
        </p>
      </header>

      {state.status === "loading" && <LookupSkeleton />}

      {state.status === "ready" && (
        <ReservationCard
          reservation={state.reservation}
          onCancel={handleCancel}
        />
      )}

      {state.status === "not-found" && (
        <div className="flex flex-col items-center gap-4">
          <EmptyState
            icon={SearchXIcon}
            title="Reserva não encontrada"
            description="Confira se o link do e-mail está completo. Se preferir, faça uma nova reserva."
          />
          <Link
            href="/reservar"
            className={cn(buttonVariants({ variant: "cta", size: "xl" }))}
          >
            Reservar um horário
          </Link>
        </div>
      )}

      {state.status === "error" && (
        <ErrorState
          title="Não foi possível carregar a reserva"
          description="Verifique sua conexão e tente de novo."
          onRetry={handleRetry}
        />
      )}
    </div>
  );
}

function LookupSkeleton() {
  return (
    <div
      className="flex flex-col gap-5 rounded-xl bg-card p-4 ring-1 ring-foreground/10 md:p-6"
      aria-busy="true"
      aria-label="Carregando reserva"
    >
      <Skeleton className="h-7 w-28 rounded-full" />
      <div className="flex flex-col gap-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="flex flex-col gap-1.5">
            <Skeleton className="h-3.5 w-16" />
            <Skeleton className="h-5 w-48" />
          </div>
        ))}
      </div>
      <Skeleton className="h-11 w-full" />
    </div>
  );
}
