"use client";

import { useState } from "react";
import { MenuIcon } from "lucide-react";

import { AdminNav } from "@/components/layout/admin/AdminNav";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="size-11 lg:hidden"
            aria-label="Abrir menu"
          />
        }
      >
        <MenuIcon strokeWidth={1.75} className="size-5" />
      </SheetTrigger>
      <SheetContent side="left" className="gap-2">
        <SheetHeader>
          <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
          <Logo />
        </SheetHeader>
        <div className="px-4">
          <AdminNav onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
