import type { Metadata } from "next";

import { ServicesTable } from "@/components/features/services/ServicesTable";

export const metadata: Metadata = {
  title: "Serviços",
};

export default function ServicesPage() {
  return <ServicesTable />;
}
