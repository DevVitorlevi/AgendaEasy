import { z } from "zod";

export const reservationSchema = z.object({
  scheduleId: z
    .number({ error: "Horário inválido." })
    .int({ error: "Horário inválido." }),
  clienteNome: z
    .string()
    .trim()
    .min(2, "Informe seu nome (mínimo 2 caracteres).")
    .max(100, "O nome pode ter no máximo 100 caracteres."),
  clienteEmail: z
    .string()
    .trim()
    .min(1, "Informe seu e-mail.")
    .pipe(z.email({ error: "Informe um e-mail válido." })),
});

export type ReservationSchema = z.infer<typeof reservationSchema>;
