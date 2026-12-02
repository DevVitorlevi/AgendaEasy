import type { Metadata } from "next";

import { AuthSplitLayout } from "@/components/features/auth/AuthSplitLayout";
import { RegisterForm } from "@/components/features/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Criar conta",
  description: "Cadastre seu estabelecimento no AgendaEasy.",
};

export default function CadastroPage() {
  return (
    <AuthSplitLayout
      title="Criar conta"
      description="Cadastre seu estabelecimento e comece a receber reservas."
    >
      <RegisterForm />
    </AuthSplitLayout>
  );
}
