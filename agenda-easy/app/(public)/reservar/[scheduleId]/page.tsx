import type { Metadata } from "next";
import Link from "next/link";
import { CalendarXIcon } from "lucide-react";

import { BookingFlow } from "@/components/features/booking/BookingFlow";
import type { BookingSummaryData } from "@/components/features/booking/BookingSummary";
import { PublicShell } from "@/components/layout/public/PublicShell";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { listAvailableSchedules } from "@/lib/api/public-schedules";

export const metadata: Metadata = {
  title: "Confirmar reserva",
  description: "Informe seus dados para confirmar o horário escolhido.",
};

interface PageProps {
  params: Promise<{ scheduleId: string }>;
}

type LoadResult =
  | { status: "ok"; data: BookingSummaryData }
  | { status: "unavailable" }
  | { status: "error" };

async function loadSummary(rawId: string): Promise<LoadResult> {
  const scheduleId = Number(rawId);

  if (!Number.isInteger(scheduleId) || scheduleId <= 0) {
    return { status: "unavailable" };
  }

  try {
    const schedules = await listAvailableSchedules();
    const schedule = schedules.find((item) => item.id === scheduleId);

    if (!schedule || !schedule.service) {
      return { status: "unavailable" };
    }

    const { service } = schedule;

    return {
      status: "ok",
      data: {
        scheduleId: schedule.id,
        serviceName: service.nome,
        date: schedule.data,
        time: schedule.hora,
        duracao: service.duracao,
        preco: service.preco,
        profissionalNome: service.profissional?.nome ?? null,
      },
    };
  } catch {
    return { status: "error" };
  }
}

export default async function ConfirmarReservaPage({ params }: PageProps) {
  const { scheduleId } = await params;
  const result = await loadSummary(scheduleId);

  return (
    <PublicShell width="md">
      {result.status === "ok" ? (
        <BookingFlow data={result.data} />
      ) : (
        <div className="flex flex-col items-center gap-4">
          {result.status === "error" ? (
            <ErrorState />
          ) : (
            <EmptyState
              icon={CalendarXIcon}
              title="Horário indisponível"
              description="Esse horário já foi reservado ou não existe mais."
            />
          )}
          <Link
            href="/reservar"
            className="inline-flex min-h-11 items-center rounded-lg px-2 font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Escolher outro horário
          </Link>
        </div>
      )}
    </PublicShell>
  );
}
