"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlertIcon, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { PasswordInput } from "@/components/features/auth/PasswordInput";
import { useAuth } from "@/hooks/useAuth";
import { DEFAULT_REDIRECT } from "@/lib/redirect";
import { loginSchema, type LoginSchema } from "@/lib/validations/auth.schema";

interface LoginFormProps {
  redirectTo?: string;
}

const FIELD_INTERACTION = "transition-colors hover:border-ring/60";

export function LoginForm({ redirectTo = DEFAULT_REDIRECT }: LoginFormProps) {
  const { login } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);

  const registerHref =
    redirectTo === DEFAULT_REDIRECT
      ? "/cadastro"
      : `/cadastro?redirectTo=${encodeURIComponent(redirectTo)}`;

  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
  });

  useEffect(() => {
    setFocus("email");
  }, [setFocus]);

  async function onSubmit(values: LoginSchema) {
    setFormError(null);
    const { error } = await login(values, redirectTo);
    if (error) {
      setFormError(error);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {formError && (
        <Alert variant="destructive">
          <CircleAlertIcon strokeWidth={1.75} />
          <AlertDescription>{formError}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="email">E-mail</Label>
        <Input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="voce@estabelecimento.com"
          className={FIELD_INTERACTION}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" className="text-sm text-destructive">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="senha">Senha</Label>
        <PasswordInput
          id="senha"
          autoComplete="current-password"
          className={FIELD_INTERACTION}
          aria-invalid={Boolean(errors.senha)}
          aria-describedby={errors.senha ? "senha-error" : undefined}
          {...register("senha")}
        />
        {errors.senha && (
          <p id="senha-error" className="text-sm text-destructive">
            {errors.senha.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="cta"
        size="xl"
        className="w-full"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
      >
        {isSubmitting && (
          <Loader2 aria-hidden="true" className="animate-spin" />
        )}
        Entrar
      </Button>

      <p className="flex flex-wrap items-center justify-center gap-x-1 text-center text-sm text-muted-foreground">
        Ainda não tem conta?
        <Link
          href={registerHref}
          className="inline-flex min-h-11 items-center rounded-md font-medium text-primary underline underline-offset-4 outline-none hover:no-underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Cadastre seu estabelecimento
        </Link>
      </p>
    </form>
  );
}
