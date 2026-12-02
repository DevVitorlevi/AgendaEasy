import { PAGE_SIZE } from "@/lib/constants";
import type {
  Reservation,
  ReservationUpdateInput,
  ReservationsPage,
} from "@/types/api";

import { backendClient } from "./backend";

export async function listReservations(
  page: number,
): Promise<ReservationsPage> {
  const { data } = await backendClient.get<ReservationsPage>("/reservations", {
    params: { page, limit: PAGE_SIZE },
  });

  return data;
}

interface UpdateReservationResponse {
  message: string;
  reserva: Reservation;
}

export async function updateReservation(
  id: number,
  input: ReservationUpdateInput,
): Promise<Reservation> {
  const { data } = await backendClient.put<UpdateReservationResponse>(
    `/reservations/${id}`,
    input,
  );

  return data.reserva;
}
