import type { Metadata } from "next";
import { CalendarXIcon } from "lucide-react";

import { PublicShell } from "@/components/layout/public/PublicShell";
import { SchedulePicker } from "@/components/features/booking/SchedulePicker";
import { EmptyState } from "@/components/shared/EmptyState";
import { ScheduleLoadError } from "@/components/features/booking/ScheduleLoadError";
import { listAvailableSchedules } from "@/lib/api/public-schedules";
import {
  groupSchedules,
  resolveInitialServiceId,
  type BookingService,
} from "@/lib/booking";

export const metadata: Metadata = {
  title: "Reservar horário",
  description: "Escolha um serviço, uma data e um horário disponível.",
};

async function loadServices(): Promise<BookingService[] | null> {
  try {
    return groupSchedules(await listAvailableSchedules());
  } catch {
    return null;
  }
}

interface ReservarPageProps {
  searchParams: Promise<{ servico?: string | string[] }>;
}

export default async function ReservarPage({
  searchParams,
}: ReservarPageProps) {
  const [services, { servico }] = await Promise.all([
    loadServices(),
    searchParams,
  ]);
  const initialServiceId = services
    ? resolveInitialServiceId(servico, services)
    : null;

  return (
    <PublicShell>
      <header className="mb-8 flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
          Reservar horário
        </h1>
        <p className="text-muted-foreground">
          Escolha o serviço, o dia e o horário. Seus dados você informa no
          próximo passo.
        </p>
      </header>

      {services === null ? (
        <ScheduleLoadError />
      ) : services.length === 0 ? (
        <EmptyState
          icon={CalendarXIcon}
          title="Nenhum horário disponível agora"
          description="Tente de novo em alguns minutos."
        />
      ) : (
        <SchedulePicker
          key={initialServiceId ?? "none"}
          services={services}
          initialServiceId={initialServiceId}
        />
      )}
    </PublicShell>
  );
}
