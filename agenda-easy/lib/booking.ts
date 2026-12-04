import { format } from "date-fns";

import type { Schedule } from "@/types/api";

export interface BookingSlot {
  scheduleId: number;
  time: string;
}

export interface BookingDay {
  date: string;
  slots: BookingSlot[];
}

export interface BookingService {
  id: number;
  nome: string;
  descricao: string | null;
  duracao: number;
  preco: string | number;
  profissionalNome: string | null;
  days: BookingDay[];
}

type ServiceDraft = Omit<BookingService, "days"> & {
  days: Map<string, BookingSlot[]>;
};

export function groupSchedules(schedules: Schedule[]): BookingService[] {
  const drafts = new Map<number, ServiceDraft>();

  for (const schedule of schedules) {
    const { service } = schedule;

    if (!service) continue;

    let draft = drafts.get(service.id);

    if (!draft) {
      draft = {
        id: service.id,
        nome: service.nome,
        descricao: service.descricao,
        duracao: service.duracao,
        preco: service.preco,
        profissionalNome: service.profissional?.nome ?? null,
        days: new Map(),
      };
      drafts.set(service.id, draft);
    }

    const slots = draft.days.get(schedule.data) ?? [];
    slots.push({ scheduleId: schedule.id, time: schedule.hora });
    draft.days.set(schedule.data, slots);
  }

  return Array.from(drafts.values())
    .map(({ days, ...service }) => ({
      ...service,
      days: Array.from(days.entries())
        .map(([date, slots]) => ({
          date,
          slots: [...slots].sort((a, b) => a.time.localeCompare(b.time)),
        }))
        .sort((a, b) => a.date.localeCompare(b.date)),
    }))
    .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
}

export function toDateKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function resolveInitialServiceId(
  param: string | string[] | undefined,
  services: BookingService[],
): number | null {
  const raw = Array.isArray(param) ? param[0] : param;

  if (!raw || !/^\d+$/.test(raw)) return null;

  const id = Number(raw);
  const service = services.find((item) => item.id === id);

  return service && service.days.length > 0 ? id : null;
}
