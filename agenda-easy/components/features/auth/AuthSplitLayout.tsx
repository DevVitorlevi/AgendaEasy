import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

import { AuthBrandPanel } from "@/components/features/auth/AuthBrandPanel";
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
    <div className="relative isolate min-h-svh overflow-hidden bg-linear-to-br from-secondary via-background to-background">
      <SkipLink />

      {/* Decorativos: só opacity animada; param com prefers-reduced-motion. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 -z-10 size-96 rounded-full bg-primary/25 blur-3xl animate-pulse [animation-duration:8s] motion-reduce:animate-none dark:bg-primary/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-32 -z-10 size-96 rounded-full bg-primary/15 blur-3xl animate-pulse [animation-duration:11s] motion-reduce:animate-none"
      />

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
          <div className="grid w-full max-w-md overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10 duration-300 ease-out animate-in fade-in slide-in-from-bottom-2 motion-reduce:animate-none lg:max-w-5xl lg:grid-cols-2">
            <AuthBrandPanel />

            <div className="flex items-center p-6 md:p-10">
              <div className="mx-auto w-full max-w-sm space-y-6">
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
                  <p className="text-base text-muted-foreground">
                    {description}
                  </p>
                </div>

                {children}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
