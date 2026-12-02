import type { Metadata } from "next";

import { SchedulesList } from "@/components/features/schedules/SchedulesList";

export const metadata: Metadata = {
  title: "Horários",
};

export default function SchedulesPage() {
  return <SchedulesList />;
}
