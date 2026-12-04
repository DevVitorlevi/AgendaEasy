"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { ErrorState } from "@/components/shared/ErrorState";

export function CatalogError() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-6 md:py-10">
      <h1 className="sr-only">AgendaEasy</h1>
      <ErrorState
        description="Não foi possível carregar os serviços. Tente de novo."
        onRetry={() => startTransition(() => router.refresh())}
      />
      <p role="status" className="sr-only">
        {isPending ? "Carregando serviços" : ""}
      </p>
    </div>
  );
}
