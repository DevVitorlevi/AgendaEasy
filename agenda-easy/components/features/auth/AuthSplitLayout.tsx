import Link from "next/link";
import { ArrowLeftIcon, CalendarIcon, CircleCheckIcon } from "lucide-react";

import { Logo } from "@/components/shared/Logo";
import { SkipLink } from "@/components/shared/SkipLink";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

interface AuthSplitLayoutProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function AuthSplitLayout({
  title,
  description,
  children,
}: AuthSplitLayoutProps) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <SkipLink />

      <aside className="hidden flex-col justify-between bg-primary p-12 text-primary-foreground lg:flex">
        <Link
          href="/"
          className="w-fit rounded-md outline-none focus-visible:ring-3 focus-visible:ring-primary-foreground/60"
        >
          <Logo className="text-primary-foreground" />
        </Link>

        <div className="space-y-8">
          <div className="space-y-3">
            <p className="font-heading text-4xl leading-tight font-bold tracking-tight">
              Sua agenda cheia, sem troca de mensagens.
            </p>
            <p className="max-w-md text-base text-primary-foreground/80">
              Cadastre serviços e horários. Seus clientes reservam sozinhos e
              você aprova ou cancela em um toque.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="w-full max-w-sm space-y-4 rounded-xl bg-card p-5 text-card-foreground ring-1 ring-foreground/10"
          >
            <p className="text-sm font-medium text-muted-foreground">
              Exemplo de reserva
            </p>
            <p className="font-heading text-xl font-semibold">
              Corte de cabelo
            </p>
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="inline-flex items-center gap-2">
                <CalendarIcon strokeWidth={1.75} className="size-4" />
                <span className="font-mono tabular-nums">Qui, 14:30</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CircleCheckIcon
                  strokeWidth={1.75}
                  className="size-4 text-success"
                />
                Aprovada
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm text-primary-foreground/80">
          Reservas online para pequenos negócios.
        </p>
      </aside>

      <div className="flex min-h-svh flex-col">
        <div className="flex items-center justify-between px-4 py-3 md:px-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <ArrowLeftIcon strokeWidth={1.75} className="size-4" />
            Voltar ao catálogo
          </Link>
          <ThemeToggle />
        </div>

        <main
          id="conteudo"
          tabIndex={-1}
          className="flex flex-1 items-center justify-center px-4 pb-12 focus:outline-none md:px-8"
        >
          <div className="w-full max-w-md space-y-8">
            <Link
              href="/"
              className="block w-fit rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden"
            >
              <Logo />
            </Link>

            <div className="space-y-2">
              <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
                {title}
              </h1>
              <p className="text-base text-muted-foreground">{description}</p>
            </div>

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
