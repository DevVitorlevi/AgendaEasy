import Link from "next/link";

export default function Home() {
  return (
    <main
      id="conteudo"
      tabIndex={-1}
      className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-6 px-6 text-center"
    >
      <h1 className="font-heading text-3xl font-bold tracking-tight">
        AgendaEasy
      </h1>
      <p className="text-base text-muted-foreground">
        Reservas online simples para o seu negócio. Estamos preparando a página
        inicial.
      </p>
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/cadastro"
          className="inline-flex h-11 items-center justify-center rounded-lg bg-cta px-5 text-sm font-medium text-cta-foreground transition-colors hover:bg-cta/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Criar conta
        </Link>
        <Link
          href="/login"
          className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-5 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Entrar
        </Link>
      </div>
    </main>
  );
}
