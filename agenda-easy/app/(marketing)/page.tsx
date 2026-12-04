import type { Metadata } from "next";

import { CatalogError } from "@/components/features/catalog/CatalogError";
import { CatalogView } from "@/components/features/catalog/CatalogView";
import { listAvailableSchedules } from "@/lib/api/public-schedules";
import { groupSchedules, type BookingService } from "@/lib/booking";

export const metadata: Metadata = {
  title: "AgendaEasy | Serviços com horário disponível",
  description: "Encontre um serviço e reserve um horário, sem criar conta.",
};

async function loadServices(): Promise<BookingService[] | null> {
  try {
    return groupSchedules(await listAvailableSchedules());
  } catch {
    return null;
  }
}

export default async function CatalogPage() {
  const services = await loadServices();

  if (!services) return <CatalogError />;

  return <CatalogView services={services} />;
}
