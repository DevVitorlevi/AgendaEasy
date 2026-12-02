import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FinalCtaProps {
  isLoggedIn: boolean;
}

export function FinalCta({ isLoggedIn }: FinalCtaProps) {
  return (
    <section
      aria-labelledby="cta-final-title"
      className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-6xl flex-col items-start justify-center gap-6 px-4 py-16 md:px-6"
    >
      <h2
        id="cta-final-title"
        className="max-w-2xl font-heading text-3xl font-bold tracking-tight text-balance md:text-4xl"
      >
        Deixe a agenda trabalhar por você.
      </h2>
      <Link
        href={isLoggedIn ? "/dashboard" : "/cadastro"}
        className={cn(buttonVariants({ variant: "cta", size: "xl" }))}
      >
        {isLoggedIn ? "Ir para o painel" : "Criar conta"}
      </Link>
    </section>
  );
}
