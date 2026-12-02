import { isBefore, isValid, parseISO, startOfDay } from "date-fns";
import { z } from "zod";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export const scheduleSchema = z.object({
  serviceId: z
    .number({ error: "Selecione um serviço." })
    .int("Selecione um serviço.")
    .positive("Selecione um serviço."),
  data: z
    .string()
    .regex(DATE_PATTERN, "Informe a data.")
    .refine((value) => isValid(parseISO(value)), "Data inválida.")
    .refine(
      (value) => !isBefore(parseISO(value), startOfDay(new Date())),
      "A data não pode ser anterior a hoje.",
    ),
  horas: z
    .array(z.string().regex(TIME_PATTERN, "Use o formato HH:mm."))
    .min(1, "Adicione pelo menos um horário.")
    .refine(
      (horas) => new Set(horas).size === horas.length,
      "Há horários repetidos.",
    ),
});

export type ScheduleSchema = z.infer<typeof scheduleSchema>;
