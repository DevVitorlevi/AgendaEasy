import Link from "next/link";

import { AdminNav } from "@/components/layout/admin/AdminNav";
import { Logo } from "@/components/shared/Logo";

export function AdminSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col gap-6 border-r border-border bg-background p-4 lg:flex">
      <Link
        href="/dashboard"
        className="flex h-10 items-center rounded-lg px-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Logo />
      </Link>
      <AdminNav />
    </aside>
  );
}
