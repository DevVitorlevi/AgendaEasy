import { Audiences } from "@/components/features/landing/Audiences";
import { FinalCta } from "@/components/features/landing/FinalCta";
import { Hero } from "@/components/features/landing/Hero";
import { HowItWorks } from "@/components/features/landing/HowItWorks";
import { hasSession } from "@/lib/session";

export default async function LandingPage() {
  const isLoggedIn = await hasSession();

  return (
    <>
      <Hero isLoggedIn={isLoggedIn} />
      <HowItWorks />
      <Audiences />
      <FinalCta isLoggedIn={isLoggedIn} />
    </>
  );
}
