"use client";

import {
  BriefcaseIcon,
  CalendarCheckIcon,
  ClockIcon,
  HourglassIcon,
} from "lucide-react";

import { useReservations } from "@/hooks/useReservations";
import { useSchedules } from "@/hooks/useSchedules";
import { useServices } from "@/hooks/useServices";

import { StatCard } from "./StatCard";
import { UpcomingReservations } from "./UpcomingReservations";
import { countPending, getUpcomingReservations } from "./upcoming";

export function DashboardOverview() {
  const reservations = useReservations(1);
  const services = useServices(1);
  const schedules = useSchedules(1);

  const reservas = reservations.data?.reservas;
  const isPartial = (reservations.data?.totalPages ?? 1) > 1;
  const partialHint = "Só a 1ª página";

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Reservas pendentes"
            href="/dashboard/reservas"
            icon={HourglassIcon}
            value={reservas ? countPending(reservas) : undefined}
            hint={isPartial ? partialHint : "Aguardando resposta"}
            isLoading={reservations.isPending}
            isError={reservations.isError}
          />
          <StatCard
            label="Serviços"
            href="/dashboard/servicos"
            icon={BriefcaseIcon}
            value={services.data?.total}
            hint="Cadastrados"
            isLoading={services.isPending}
            isError={services.isError}
          />
          <StatCard
            label="Horários livres"
            href="/dashboard/horarios"
            icon={ClockIcon}
            value={schedules.data?.total}
            hint="Só horários livres"
            isLoading={schedules.isPending}
            isError={schedules.isError}
          />
          <StatCard
            label="Próximas reservas"
            href="/dashboard/reservas"
            icon={CalendarCheckIcon}
            value={
              reservas ? getUpcomingReservations(reservas).length : undefined
            }
            hint={isPartial ? partialHint : "A partir de agora"}
            isLoading={reservations.isPending}
            isError={reservations.isError}
          />
        </div>
        <p className="text-sm text-muted-foreground">
          {isPartial
            ? "Pendentes e próximas consideram só a primeira página de reservas (10 por vez). "
            : ""}
          Horários mostra apenas os livres; os já reservados não entram na
          contagem.
        </p>
      </div>

      <UpcomingReservations />
    </div>
  );
}
