'use client';

import { useAuth } from '@/context/AuthContext';
import { Sidebar } from '@/components/custom/SideBar';
import { Loader2 } from 'lucide-react';

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoggedIn, isLoading } = useAuth();

  // 1. Se estiver carregando (verificando token no LocalStorage)
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-primary">Carregando sessão...</span>
      </div>
    );
  }

  // 2. Se não estiver logado, o AuthContext já redireciona para /login. 
  // O layout simplesmente não renderiza o conteúdo aqui.
  if (!isLoggedIn) {
    return null;
  }

  // 3. Se estiver logado, renderiza o layout principal
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8 md:p-12 w-full">
        {children}
      </main>
    </div>
  );
}