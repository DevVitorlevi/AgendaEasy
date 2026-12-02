"use client";

import { useQuery } from "@tanstack/react-query";

import { listServices } from "@/lib/api/services";
import { queryKeys } from "@/lib/query-keys";

export function useServices(page = 1) {
  return useQuery({
    queryKey: queryKeys.services({ page }),
    queryFn: () => listServices(page),
  });
}
