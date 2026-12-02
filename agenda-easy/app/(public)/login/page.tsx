import type { Metadata } from "next";

import { AuthSplitLayout } from "@/components/features/auth/AuthSplitLayout";
import { LoginForm } from "@/components/features/auth/LoginForm";
import { getSafeRedirect } from "@/lib/redirect";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Acesse o painel do seu estabelecimento.",
};

interface LoginPageProps {
  searchParams: Promise<{ redirectTo?: string | string[] }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const redirectTo = getSafeRedirect(params.redirectTo);

  return (
    <AuthSplitLayout
      title="Entrar"
      description="Acesse o painel do seu estabelecimento."
    >
      <LoginForm redirectTo={redirectTo} />
    </AuthSplitLayout>
  );
}
