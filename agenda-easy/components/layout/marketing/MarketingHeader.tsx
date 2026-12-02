import Link from "next/link";

import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MarketingHeaderProps {
  isLoggedIn: boolean;
}

export function MarketingHeader({ isLoggedIn }: MarketingHeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-border bg-background">
      <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between gap-3 px-4 md:px-6">
        <Link
          href="/"
          aria-label="AgendaEasy, página inicial"
          className="rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Principal"
          className="flex items-center gap-1 sm:gap-2"
        >
          <ThemeToggle />
          {isLoggedIn ? (
            <Link
              href="/dashboard"
              className={cn(buttonVariants({ variant: "cta", size: "xl" }))}
            >
              Ir para o painel
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className={cn(buttonVariants({ variant: "ghost", size: "xl" }))}
              >
                Entrar
              </Link>
              <Link
                href="/cadastro"
                className={cn(buttonVariants({ variant: "cta", size: "xl" }))}
              >
                Criar conta
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
