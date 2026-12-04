import { PAGE_SIZE } from "@/lib/constants";
import type { Schedule, ScheduleInput, SchedulesPage } from "@/types/api";

import { backendClient } from "./backend";

export async function listSchedules(page: number): Promise<SchedulesPage> {
  const { data } = await backendClient.get<SchedulesPage>("/schedules/mine", {
    params: { page, limit: PAGE_SIZE },
  });

  return data;
}

export async function createSchedule(input: ScheduleInput): Promise<Schedule> {
  const { data } = await backendClient.post<Schedule>("/schedules", input);

  return data;
}

export async function deleteSchedule(id: number): Promise<void> {
  await backendClient.delete(`/schedules/${id}`);
}
