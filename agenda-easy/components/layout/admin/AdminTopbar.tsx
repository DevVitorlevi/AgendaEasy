import Link from "next/link";

import { MobileNav } from "@/components/layout/admin/MobileNav";
import { UserMenu } from "@/components/layout/admin/UserMenu";
import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

export function AdminTopbar() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-border bg-background px-4 md:px-6 lg:justify-end lg:px-8">
      <MobileNav />
      <Link
        href="/dashboard"
        className="rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden"
      >
        <Logo />
      </Link>
      <div className="ml-auto flex items-center gap-1 lg:ml-0">
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}
