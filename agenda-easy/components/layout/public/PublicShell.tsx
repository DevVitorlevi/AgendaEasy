import Link from "next/link";

import { Logo } from "@/components/shared/Logo";
import { SkipLink } from "@/components/shared/SkipLink";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { cn } from "@/lib/utils";

const WIDTHS = {
  md: "max-w-md",
  "2xl": "max-w-2xl",
} as const;

interface PublicShellProps {
  children: React.ReactNode;
  width?: keyof typeof WIDTHS;
}

export function PublicShell({ children, width = "2xl" }: PublicShellProps) {
  const container = cn("mx-auto w-full px-4", WIDTHS[width]);

  return (
    <div className="min-h-dvh bg-background">
      <SkipLink />
      <header className="border-b border-border">
        <div className={cn(container, "flex h-14 items-center justify-between")}>
          <Link
            href="/"
            className="-ml-1 flex min-h-11 items-center rounded-lg px-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Logo />
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <main
        id="conteudo"
        tabIndex={-1}
        className={cn(container, "py-6 outline-none md:py-10")}
      >
        {children}
      </main>
    </div>
  );
}
