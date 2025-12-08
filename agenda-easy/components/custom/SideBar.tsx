'use client';

import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, LayoutDashboard, Settings, Users, Briefcase, LogOut, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils'; // Função utilitária do ShadCN

// ----------------------------------------------------------------------
// 1. Definição dos Links de Navegação
// ----------------------------------------------------------------------

const adminLinks = [
  { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/reservas', icon: Calendar, label: 'Gerenciar Reservas' },
  { href: '/admin/servicos', icon: Briefcase, label: 'Serviços & Profissionais' },
  { href: '/admin/usuarios', icon: Users, label: 'Usuários' },
];

const clientLinks = [
  { href: '/agenda', icon: Calendar, label: 'Nova Reserva' },
  { href: '/minhas-reservas', icon: Calendar, label: 'Minhas Reservas' },
  // Exemplo de rota de configurações que poderia existir
  { href: '/perfil', icon: Settings, label: 'Perfil' },
];

// ----------------------------------------------------------------------
// 2. Componente de Link (Para aplicar o estilo ativo)
// ----------------------------------------------------------------------

type NavLinkProps = {
  href: string;
  icon: React.ElementType;
  label: string;
};

const NavLink: React.FC<NavLinkProps> = ({ href, icon: Icon, label }) => {
  const pathname = usePathname();
  const isActive = pathname.startsWith(href); // Verifica se a rota atual começa com o link

  return (
    <Link
      href={href}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2 transition-colors',
        // Estilo Inativo (roxo escuro)
        'text-muted-foreground hover:bg-secondary hover:text-primary-foreground',
        // Estilo Ativo (roxo vibrante)
        isActive && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground',
      )}
    >
      <Icon className="h-5 w-5" />
      {label}
    </Link>
  );
};

// ----------------------------------------------------------------------
// 3. Componente Principal
// ----------------------------------------------------------------------

export function Sidebar() {
  const { user, logout, isAdmin } = useAuth();
  const links = isAdmin ? adminLinks : clientLinks;

  const NavContent = (
    <div className="flex flex-col gap-2 p-4">
      <h2 className="text-lg font-semibold text-primary">AgendaFácil</h2>
      <Separator className="mb-2" />
      <nav className="grid gap-1">
        {links.map((link) => (
          <NavLink key={link.href} {...link} />
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-border">
        <div className="text-sm font-medium text-foreground">Olá, {user?.nome.split(' ')[0]}</div>
        <div className="text-xs text-muted-foreground mb-3">{isAdmin ? 'Administrador' : 'Cliente'}</div>
        <Button onClick={logout} variant="outline" className="w-full">
          <LogOut className="h-4 w-4 mr-2" />
          Sair
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. Versão Desktop (Fixo) */}
      <aside className="hidden md:block w-64 bg-card border-r border-border min-h-screen">
        {NavContent}
      </aside>

      {/* 2. Versão Mobile (Sheet/Drawer) */}
      <Sheet>
        <SheetTrigger asChild className="md:hidden">
          <Button variant="outline" size="icon" className="fixed top-4 left-4 z-50">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Abrir menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs bg-card p-0">
          {/* Adiciona o X de fechar no NavContent para mobile */}
          <div className="flex justify-end p-4">
            <SheetTrigger asChild>
              <X className="h-6 w-6 text-foreground cursor-pointer" />
            </SheetTrigger>
          </div>
          {NavContent}
        </SheetContent>
      </Sheet>
    </>
  );
}