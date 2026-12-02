import type { Metadata } from "next";

import { AuthSplitLayout } from "@/components/features/auth/AuthSplitLayout";
import { LoginForm } from "@/components/features/auth/LoginForm";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Acesse o painel do seu estabelecimento.",
};

export default function LoginPage() {
  return (
    <AuthSplitLayout
      title="Entrar"
      description="Acesse o painel do seu estabelecimento."
    >
      <LoginForm />
    </AuthSplitLayout>
  );
}
