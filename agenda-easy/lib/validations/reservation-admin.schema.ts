import { z } from "zod";

const MIN_REASON_LENGTH = 5;

export const reservationAdminSchema = z
  .object({
    status: z.enum(["pendente", "aprovada", "cancelada"], {
      error: "Selecione um status.",
    }),
    motivoRecusa: z.string().trim().optional(),
  })
  .superRefine((values, ctx) => {
    if (
      values.status === "cancelada" &&
      (values.motivoRecusa?.length ?? 0) < MIN_REASON_LENGTH
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["motivoRecusa"],
        message: `Informe o motivo com pelo menos ${MIN_REASON_LENGTH} caracteres.`,
      });
    }
  });

export type ReservationAdminSchema = z.infer<typeof reservationAdminSchema>;
