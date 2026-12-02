import { Logo } from "@/components/shared/Logo";

export function MarketingFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-3 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center md:px-6">
        <Logo />
        <p>© {new Date().getFullYear()} AgendaEasy. Reservas online simples.</p>
      </div>
    </footer>
  );
}
