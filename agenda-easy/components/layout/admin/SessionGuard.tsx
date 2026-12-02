"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { setSessionExpiredHandler } from "@/lib/api/backend";

export function SessionGuard() {
  const router = useRouter();

  useEffect(() => {
    setSessionExpiredHandler(() => {
      const { pathname, search } = window.location;
      const redirectTo = encodeURIComponent(`${pathname}${search}`);

      toast.error("Sua sessão expirou. Entre de novo para continuar.");
      router.replace(`/login?redirectTo=${redirectTo}`);
    });

    return () => {
      setSessionExpiredHandler(null);
    };
  }, [router]);

  return null;
}
