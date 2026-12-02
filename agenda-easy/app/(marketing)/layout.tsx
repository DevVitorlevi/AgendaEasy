import { MarketingFooter } from "@/components/layout/marketing/MarketingFooter";
import { MarketingHeader } from "@/components/layout/marketing/MarketingHeader";
import { SkipLink } from "@/components/shared/SkipLink";
import { hasSession } from "@/lib/session";

export default async function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isLoggedIn = await hasSession();

  return (
    <>
      <SkipLink />
      <MarketingHeader isLoggedIn={isLoggedIn} />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <MarketingFooter />
    </>
  );
}
