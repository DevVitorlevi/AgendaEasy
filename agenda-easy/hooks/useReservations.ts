"use client";

import { useQuery } from "@tanstack/react-query";

import { listReservations } from "@/lib/api/reservations";
import { queryKeys } from "@/lib/query-keys";

export function useReservations(page = 1) {
  return useQuery({
    queryKey: queryKeys.reservations({ page }),
    queryFn: () => listReservations(page),
  });
}
