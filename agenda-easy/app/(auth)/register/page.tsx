'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

// Esquema de Validação Zod para Registro
const registerSchema = z.object({
  nome: z.string().min(3, { message: "O nome deve ter no mínimo 3 caracteres." }),
  email: z.string().email({ message: "E-mail inválido." }),
  senha: z.string().min(6, { message: "A senha deve ter no mínimo 6 caracteres." }),
  // Confirmar senha (opcional, mas recomendado para UX)
  confirmarSenha: z.string(),
}).refine((data) => data.senha === data.confirmarSenha, {
  // Regra de refino: as senhas devem ser iguais
  message: "As senhas não coincidem.",
  path: ["confirmarSenha"], // Coloca o erro no campo de confirmação
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const { register, isLoading } = useAuth();

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      nome: '',
      email: '',
      senha: '',
      confirmarSenha: '',
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      // Chamamos a função register do contexto, que já define o tipo como 'cliente'
      await register({ nome: data.nome, email: data.email, senha: data.senha, tipo: 'cliente' });

      // O redirecionamento e toast de sucesso estão no AuthContext.tsx
    } catch (error) {
      // Erro já tratado e exibido via toast no api.ts
      console.error('Erro de registro capturado no frontend:', error);
    }
  };

  return (
    <Card>
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Crie sua Conta</CardTitle>
        <CardDescription>
          Preencha os dados abaixo para agendar seus serviços.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

            {/* Campo Nome */}
            <FormField
              control={form.control}
              name="nome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome Completo</FormLabel>
                  <FormControl>
                    <Input placeholder="Seu nome" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Campo E-mail */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>E-mail</FormLabel>
                  <FormControl>
                    <Input placeholder="seu.email@exemplo.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Campo Senha */}
            <FormField
              control={form.control}
              name="senha"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Senha</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="********" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Campo Confirmar Senha */}
            <FormField
              control={form.control}
              name="confirmarSenha"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirmar Senha</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="Repita a senha" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isLoading || form.formState.isSubmitting}>
              {isLoading || form.formState.isSubmitting ? 'Registrando...' : 'Criar Conta'}
            </Button>
          </form>
        </Form>
        <div className="mt-4 text-center text-sm">
          Já possui uma conta?{' '}
          <Link href="/login" className="text-primary hover:underline">
            Fazer Login
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}