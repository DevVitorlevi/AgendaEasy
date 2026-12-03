import { apiClient } from "./client";
import type { Reservation, ReservationCreateInput } from "@/types/api";

interface ReservationMutationResponse {
  message: string;
  reserva: Reservation;
}

function tokenPath(cancelToken: string): string {
  return `/reservations/token/${encodeURIComponent(cancelToken)}`;
}

export async function createReservation(
  input: ReservationCreateInput,
): Promise<Reservation> {
  const { data } = await apiClient.post<ReservationMutationResponse>(
    "/reservations",
    input,
  );

  return data.reserva;
}

export async function getReservationByToken(
  cancelToken: string,
): Promise<Reservation> {
  const { data } = await apiClient.get<Reservation>(tokenPath(cancelToken));

  return data;
}

export async function cancelReservationByToken(
  cancelToken: string,
): Promise<Reservation> {
  const { data } = await apiClient.put<ReservationMutationResponse>(
    tokenPath(cancelToken),
    { status: "cancelada" },
  );

  return data.reserva;
}
