import type { Metadata } from "next";

import { ReservationsTable } from "@/components/features/reservations/ReservationsTable";

export const metadata: Metadata = {
  title: "Reservas",
};

export default function ReservationsPage() {
  return <ReservationsTable />;
}
