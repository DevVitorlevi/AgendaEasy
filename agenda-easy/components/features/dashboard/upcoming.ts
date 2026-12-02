import { isValid, parseISO } from "date-fns";

import type { Reservation } from "@/types/api";

interface DatedReservation {
  reservation: Reservation;
  start: Date;
}

function toDated(reservation: Reservation): DatedReservation | null {
  const schedule = reservation.Schedule;

  if (!schedule) return null;

  const start = parseISO(`${schedule.data}T${schedule.hora}`);

  return isValid(start) ? { reservation, start } : null;
}

export function countPending(reservations: Reservation[]): number {
  return reservations.filter((item) => item.status === "pendente").length;
}

export function getUpcomingReservations(
  reservations: Reservation[],
  now: Date = new Date(),
): Reservation[] {
  return reservations
    .map(toDated)
    .filter(
      (item): item is DatedReservation =>
        item !== null &&
        item.reservation.status !== "cancelada" &&
        item.start >= now,
    )
    .sort((a, b) => a.start.getTime() - b.start.getTime())
    .map((item) => item.reservation);
}
