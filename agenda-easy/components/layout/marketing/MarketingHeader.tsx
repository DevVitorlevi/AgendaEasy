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
      <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between gap-2 px-4 md:px-6">
        <Link
          href="/"
          aria-label="AgendaEasy, página inicial"
          className="inline-flex min-h-11 min-w-11 items-center rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Logo className="[&>span]:hidden min-[400px]:[&>span]:inline" />
        </Link>

        <nav
          aria-label="Principal"
          className="flex items-center gap-1 sm:gap-2"
        >
          <ThemeToggle />
          <Link
            href={isLoggedIn ? "/dashboard" : "/login"}
            className={cn(
              buttonVariants({ variant: "ghost", size: "xl" }),
              "px-3 text-sm text-muted-foreground",
            )}
          >
            {isLoggedIn ? "Ir para o painel" : "Sou estabelecimento"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
