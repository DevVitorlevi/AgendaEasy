import { serverFetch } from "./server";
import type { Schedule, SchedulesPage } from "@/types/api";

const PUBLIC_PAGE_LIMIT = 50;
const MAX_PAGES = 20;

function fetchPage(page: number): Promise<SchedulesPage> {
  return serverFetch<SchedulesPage>(
    `/schedules?page=${page}&limit=${PUBLIC_PAGE_LIMIT}`,
    { tags: ["schedules"] },
  );
}

export async function listAvailableSchedules(): Promise<Schedule[]> {
  const first = await fetchPage(1);
  const lastPage = Math.min(first.totalPages, MAX_PAGES);

  if (lastPage <= 1) {
    return first.horarios;
  }

  const rest = await Promise.all(
    Array.from({ length: lastPage - 1 }, (_, index) => fetchPage(index + 2)),
  );

  return [first, ...rest].flatMap((page) => page.horarios);
}
