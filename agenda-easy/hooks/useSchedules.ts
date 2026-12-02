"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  createSchedule,
  deleteSchedule,
  listSchedules,
} from "@/lib/api/schedules";
import { queryKeyRoots, queryKeys } from "@/lib/query-keys";
import type { ScheduleSchema } from "@/lib/validations/schedule.schema";

export function useSchedules(page = 1) {
  return useQuery({
    queryKey: queryKeys.schedules({ page }),
    queryFn: () => listSchedules(page),
  });
}

interface CreateSchedulesResult {
  created: number;
  failed: string[];
}

export function useCreateSchedules() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      values: ScheduleSchema,
    ): Promise<CreateSchedulesResult> => {
      const results = await Promise.allSettled(
        values.horas.map((hora) =>
          createSchedule({
            data: values.data,
            hora,
            serviceId: values.serviceId,
          }),
        ),
      );

      const failed = values.horas.filter(
        (_, index) => results[index].status === "rejected",
      );
      const firstRejected = results.find(
        (result): result is PromiseRejectedResult =>
          result.status === "rejected",
      );

      if (firstRejected && failed.length === values.horas.length) {
        throw firstRejected.reason;
      }

      return { created: values.horas.length - failed.length, failed };
    },
    onSuccess: ({ created, failed }) => {
      void queryClient.invalidateQueries({ queryKey: queryKeyRoots.schedules });

      if (failed.length > 0) {
        toast.warning(
          `${created} horário(s) criado(s). Falharam: ${failed.join(", ")}.`,
        );
        return;
      }

      toast.success(
        created === 1 ? "Horário criado." : `${created} horários criados.`,
      );
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}

export function useDeleteSchedule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteSchedule(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeyRoots.schedules });
      toast.success("Horário excluído.");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
