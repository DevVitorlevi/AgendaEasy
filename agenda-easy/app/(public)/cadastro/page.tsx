import type { Metadata } from "next";

import { AuthSplitLayout } from "@/components/features/auth/AuthSplitLayout";
import { RegisterForm } from "@/components/features/auth/RegisterForm";
import { getSafeRedirect } from "@/lib/redirect";

export const metadata: Metadata = {
  title: "Criar conta",
  description: "Cadastre seu estabelecimento no AgendaEasy.",
};

interface CadastroPageProps {
  searchParams: Promise<{ redirectTo?: string | string[] }>;
}

export default async function CadastroPage({
  searchParams,
}: CadastroPageProps) {
  const params = await searchParams;
  const redirectTo = getSafeRedirect(params.redirectTo);

  return (
    <AuthSplitLayout
      title="Criar conta"
      description="Cadastre seu estabelecimento para receber reservas online."
    >
      <RegisterForm redirectTo={redirectTo} />
    </AuthSplitLayout>
  );
}
