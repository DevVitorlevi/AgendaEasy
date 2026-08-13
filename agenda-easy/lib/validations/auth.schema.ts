// lib/validations/auth.schema.ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Informe seu e-mail.")
    .email("Informe um e-mail válido."),
  senha: z.string().min(1, "Informe sua senha."),
});

export type LoginSchema = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  nome: z
    .string()
    .min(2, "Nome deve ter pelo menos 2 caracteres.")
    .max(100, "Nome muito longo."),
  email: z
    .string()
    .min(1, "Informe seu e-mail.")
    .email("Informe um e-mail válido."),
  senha: z
    .string()
    .min(6, "Senha deve ter pelo menos 6 caracteres.")
    .max(72, "Senha muito longa."),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
