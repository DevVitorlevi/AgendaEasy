# AgendaEasy — Frontend

Aplicação web do AgendaEasy. Visão geral, backend e deploy no [README principal](../README.md).

## Stack

- Next.js 16 (App Router) e React 19
- TypeScript (strict)
- Tailwind CSS v4 e shadcn/ui sobre `@base-ui/react`
- React Hook Form + Zod, TanStack Query, Zustand (só autenticação)
- `next-themes` e `sonner`

## Como rodar

Com o backend em execução:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra http://localhost:3000.

| Variável               | Uso                        | Valor local                 |
| ---------------------- | -------------------------- | --------------------------- |
| `NEXT_PUBLIC_API_URL`  | API usada pelo navegador   | `http://localhost:5000/api` |
| `API_URL`              | API usada só no servidor   | `http://localhost:5000/api` |
| `NEXT_PUBLIC_SITE_URL` | URL do frontend (metadata) | `http://localhost:3000`     |

## Scripts

| Comando         | O que faz                   |
| --------------- | --------------------------- |
| `npm run dev`   | Servidor de desenvolvimento |
| `npm run build` | Build de produção           |
| `npm run start` | Serve o build               |
| `npm run lint`  | Roda o ESLint               |
| `npm run seed`  | Cria dados de demonstração  |

### Seed

```bash
SEED_PASSWORD='sua-senha-forte' npm run seed
```

Por padrão usa a API local. Para uma API remota, informe também `API_URL` e
`SEED_ALLOW_REMOTE=1` na mesma linha. O seed cria reservas que disparam e-mails:
desligue o envio no backend (`BREVO_API_KEY` vazia) antes de rodar.

## Autenticação

O token JWT fica somente em um cookie `httpOnly` (`agendaeasy_token`).
O JavaScript do navegador nunca o lê.
