"use client";

import { useQuery } from "@tanstack/react-query";

import { listSchedules } from "@/lib/api/schedules";
import { queryKeys } from "@/lib/query-keys";

export function useSchedules(page = 1) {
  return useQuery({
    queryKey: queryKeys.schedules({ page }),
    queryFn: () => listSchedules(page),
  });
}
