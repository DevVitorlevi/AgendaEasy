"use client";

import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="conteudo"
      tabIndex={-1}
      className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-4 px-6 text-center"
    >
      <div role="alert" className="flex flex-col items-center gap-4">
        <TriangleAlert
          className="size-6 text-destructive"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <h1 className="font-heading text-3xl font-bold tracking-tight">
          Algo deu errado
        </h1>
        <p className="text-base text-muted-foreground">
          Não foi possível carregar esta página. Tente de novo em instantes.
        </p>
      </div>
      <Button size="xl" onClick={reset}>
        Tentar de novo
      </Button>
    </main>
  );
}
