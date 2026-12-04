export function MarketingFooter() {
  return (
    <footer className="border-t border-border">
      <p className="mx-auto w-full max-w-6xl px-4 py-6 text-sm text-muted-foreground md:px-6">
        © {new Date().getFullYear()} AgendaEasy. Reservas online simples.
      </p>
    </footer>
  );
}
