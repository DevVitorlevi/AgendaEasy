import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="conteudo"
      tabIndex={-1}
      className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-4 px-6 text-center"
    >
      <p className="font-mono text-sm font-medium tabular-nums text-muted-foreground">
        404
      </p>
      <h1 className="font-heading text-3xl font-bold tracking-tight">
        Página não encontrada
      </h1>
      <p className="text-base text-muted-foreground">
        O endereço não existe ou foi movido. Confira o link ou volte ao início.
      </p>
      <Button
        size="xl"
        nativeButton={false}
        render={<Link href="/">Voltar ao início</Link>}
      />
    </main>
  );
}
