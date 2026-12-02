import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { ApiError } from "@/lib/api/client";
import {
  createService,
  deleteService,
  listServices,
  updateService,
} from "@/lib/api/services";
import { queryKeyRoots, queryKeys } from "@/lib/query-keys";
import type { ServiceSchema } from "@/lib/validations/service.schema";
import { useAuthStore } from "@/store/auth-store";
import type { ServiceInput } from "@/types/api";

export function useServices(page = 1) {
  return useQuery({
    queryKey: queryKeys.services({ page }),
    queryFn: () => listServices(page),
  });
}

function useAdminId(): number {
  const userId = useAuthStore((state) => state.user?.id);

  if (userId === undefined) {
    throw new ApiError("Sessão não identificada. Entre novamente.", null);
  }

  return userId;
}

function toServiceInput(
  values: ServiceSchema,
  profissionalId: number,
): ServiceInput {
  return { ...values, profissionalId };
}

function useServicesMutationHandlers(successMessage: string) {
  const queryClient = useQueryClient();

  return {
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeyRoots.services });
      toast.success(successMessage);
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  };
}

export function useCreateService() {
  const profissionalId = useAdminId();

  return useMutation({
    mutationFn: (values: ServiceSchema) =>
      createService(toServiceInput(values, profissionalId)),
    ...useServicesMutationHandlers("Serviço criado."),
  });
}

export function useUpdateService() {
  const profissionalId = useAdminId();

  return useMutation({
    mutationFn: ({ id, values }: { id: number; values: ServiceSchema }) =>
      updateService(id, toServiceInput(values, profissionalId)),
    ...useServicesMutationHandlers("Serviço atualizado."),
  });
}

export function useDeleteService() {
  return useMutation({
    mutationFn: (id: number) => deleteService(id),
    ...useServicesMutationHandlers("Serviço excluído."),
  });
}
