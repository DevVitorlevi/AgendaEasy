"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { loginAdmin, registerAdmin, logoutAdmin } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
import { getSafeRedirect } from "@/lib/redirect";
import type {
  LoginSchema,
  RegisterSchema,
} from "@/lib/validations/auth.schema";
import type { User } from "@/types/api";

export function useAuth() {
  const { user, isAuthenticated, setUser, clear } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    let isMounted = true;

    async function hydrate() {
      try {
        const response = await fetch("/api/auth/me");
        const data: { user: Pick<User, "id" | "nome" | "tipo"> | null } =
          await response.json();

        if (isMounted && data.user) {
          setUser(data.user as User);
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    hydrate();
    return () => {
      isMounted = false;
    };
  }, [setUser]);

  async function login(
    input: LoginSchema,
    redirectTo?: string,
  ): Promise<{ error: string | null }> {
    try {
      const loggedUser = await loginAdmin(input);
      setUser(loggedUser);
      router.push(getSafeRedirect(redirectTo));
      return { error: null };
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : "Não foi possível fazer login.";
      return { error: message };
    }
  }

  async function register(
    input: RegisterSchema,
    redirectTo?: string,
  ): Promise<{ error: string | null }> {
    try {
      const registeredUser = await registerAdmin(input);
      setUser(registeredUser);
      router.push(getSafeRedirect(redirectTo));
      return { error: null };
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : "Não foi possível criar a conta.";
      return { error: message };
    }
  }

  async function logout(): Promise<void> {
    await logoutAdmin();
    clear();
    router.push("/login");
  }

  return { user, isAuthenticated, isLoading, login, register, logout };
}
