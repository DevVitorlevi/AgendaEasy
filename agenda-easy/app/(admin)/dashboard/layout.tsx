import type { Metadata } from "next";

import { AdminSidebar } from "@/components/layout/admin/AdminSidebar";
import { AdminTopbar } from "@/components/layout/admin/AdminTopbar";
import { SessionGuard } from "@/components/layout/admin/SessionGuard";
import { SkipLink } from "@/components/shared/SkipLink";
import { QueryProvider } from "@/providers/QueryProvider";

export const metadata: Metadata = {
  title: "Painel",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <QueryProvider>
      <SessionGuard />
      <SkipLink />
      <div className="min-h-dvh bg-background">
        <AdminSidebar />
        <div className="lg:pl-60">
          <AdminTopbar />
          <main
            id="conteudo"
            tabIndex={-1}
            className="mx-auto w-full max-w-6xl p-4 outline-none md:p-6 lg:p-8"
          >
            {children}
          </main>
        </div>
      </div>
    </QueryProvider>
  );
}
