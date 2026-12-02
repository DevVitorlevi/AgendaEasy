import { PAGE_SIZE } from "@/lib/constants";
import type { ReservationsPage } from "@/types/api";

import { backendClient } from "./backend";

export async function listReservations(
  page: number,
): Promise<ReservationsPage> {
  const { data } = await backendClient.get<ReservationsPage>("/reservations", {
    params: { page, limit: PAGE_SIZE },
  });

  return data;
}
