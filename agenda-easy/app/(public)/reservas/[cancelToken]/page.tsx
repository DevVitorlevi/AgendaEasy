import type { Metadata } from "next";

import { ReservationLookup } from "@/components/features/reservation-lookup/ReservationLookup";
import { PublicShell } from "@/components/layout/public/PublicShell";

export const metadata: Metadata = {
  title: "Minha reserva",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

interface PageProps {
  params: Promise<{ cancelToken: string }>;
}

export default async function ReservaPage({ params }: PageProps) {
  const { cancelToken } = await params;

  return (
    <PublicShell width="md">
      <ReservationLookup cancelToken={cancelToken} />
    </PublicShell>
  );
}
