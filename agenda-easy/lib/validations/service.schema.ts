import { z } from "zod";

export const serviceSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, "Nome deve ter pelo menos 2 caracteres.")
    .max(80, "Nome deve ter no máximo 80 caracteres."),
  descricao: z
    .string()
    .trim()
    .max(500, "Descrição deve ter no máximo 500 caracteres."),
  duracao: z
    .number({ error: "Informe a duração em minutos." })
    .int("A duração deve ser um número inteiro de minutos.")
    .min(5, "A duração mínima é de 5 minutos.")
    .max(480, "A duração máxima é de 480 minutos."),
  preco: z
    .number({ error: "Informe o preço." })
    .min(0, "O preço não pode ser negativo.")
    .refine(
      (value) => Math.abs(value * 100 - Math.round(value * 100)) < 1e-6,
      "Use no máximo 2 casas decimais.",
    ),
});

export type ServiceSchema = z.infer<typeof serviceSchema>;
