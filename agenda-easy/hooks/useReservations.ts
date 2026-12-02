"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { listReservations, updateReservation } from "@/lib/api/reservations";
import { queryKeyRoots, queryKeys } from "@/lib/query-keys";
import type { ReservationAdminSchema } from "@/lib/validations/reservation-admin.schema";

export function useReservations(page = 1) {
  return useQuery({
    queryKey: queryKeys.reservations({ page }),
    queryFn: () => listReservations(page),
  });
}

interface UpdateReservationVariables {
  id: number;
  values: ReservationAdminSchema;
}

const SUCCESS_MESSAGES = {
  aprovada: "Reserva aprovada.",
  cancelada: "Reserva cancelada.",
  pendente: "Reserva marcada como pendente.",
} as const;

export function useUpdateReservation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, values }: UpdateReservationVariables) =>
      updateReservation(
        id,
        values.status === "cancelada"
          ? { status: values.status, motivoRecusa: values.motivoRecusa }
          : { status: values.status },
      ),
    onSuccess: (reservation) => {
      void queryClient.invalidateQueries({
        queryKey: queryKeyRoots.reservations,
      });
      void queryClient.invalidateQueries({ queryKey: queryKeyRoots.schedules });
      toast.success(SUCCESS_MESSAGES[reservation.status]);
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
