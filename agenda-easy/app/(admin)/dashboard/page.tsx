import type { Metadata } from "next";

import { DashboardOverview } from "@/components/features/dashboard/DashboardOverview";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Visão geral",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Visão geral"
        description="Resumo do seu negócio e das próximas reservas."
      />
      <DashboardOverview />
    </div>
  );
}
