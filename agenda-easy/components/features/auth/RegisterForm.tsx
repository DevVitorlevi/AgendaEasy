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
import { PasswordChecklist } from "@/components/features/auth/PasswordChecklist";
import { PasswordInput } from "@/components/features/auth/PasswordInput";
import { useAuth } from "@/hooks/useAuth";
import { DEFAULT_REDIRECT } from "@/lib/redirect";
import {
  registerSchema,
  type RegisterSchema,
} from "@/lib/validations/auth.schema";

interface RegisterFormProps {
  redirectTo?: string;
}

const FIELD_INTERACTION = "transition-colors hover:border-ring/60";

export function RegisterForm({
  redirectTo = DEFAULT_REDIRECT,
}: RegisterFormProps) {
  const { register: registerAdmin } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);

  const loginHref =
    redirectTo === DEFAULT_REDIRECT
      ? "/login"
      : `/login?redirectTo=${encodeURIComponent(redirectTo)}`;

  const {
    register,
    handleSubmit,
    setFocus,
    watch,
    formState: { errors, isSubmitting, isSubmitted, touchedFields },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
  });

  const senha = watch("senha") ?? "";
  const showPasswordErrors = Boolean(touchedFields.senha) || isSubmitted;

  useEffect(() => {
    setFocus("nome");
  }, [setFocus]);

  async function onSubmit(values: RegisterSchema) {
    setFormError(null);
    const { error } = await registerAdmin(values, redirectTo);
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
        <Label htmlFor="nome">Nome</Label>
        <Input
          id="nome"
          autoComplete="name"
          placeholder="Seu nome"
          className={FIELD_INTERACTION}
          aria-invalid={Boolean(errors.nome)}
          aria-describedby={errors.nome ? "nome-error" : undefined}
          {...register("nome")}
        />
        {errors.nome && (
          <p id="nome-error" className="text-sm text-destructive">
            {errors.nome.message}
          </p>
        )}
      </div>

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
          autoComplete="new-password"
          className={FIELD_INTERACTION}
          aria-invalid={Boolean(errors.senha)}
          aria-describedby="senha-requisitos"
          {...register("senha")}
        />
        <PasswordChecklist
          id="senha-requisitos"
          value={senha}
          showErrors={showPasswordErrors}
        />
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
        Criar conta
      </Button>

      <p className="flex flex-wrap items-center justify-center gap-x-1 text-center text-sm text-muted-foreground">
        Já tem conta?
        <Link
          href={loginHref}
          className="inline-flex min-h-11 items-center rounded-md font-medium text-primary underline underline-offset-4 outline-none transition-colors hover:text-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Entrar
        </Link>
      </p>
    </form>
  );
}
