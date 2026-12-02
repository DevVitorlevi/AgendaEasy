import { PAGE_SIZE } from "@/lib/constants";
import type { SchedulesPage } from "@/types/api";

import { backendClient } from "./backend";

export async function listSchedules(page: number): Promise<SchedulesPage> {
  const { data } = await backendClient.get<SchedulesPage>("/schedules", {
    params: { page, limit: PAGE_SIZE },
  });

  return data;
}
