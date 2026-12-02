# AgendaEasy — Frontend

Reservas online para pequenos negócios (salões, barbearias, consultórios, estúdios).
O dono do negócio tem conta e gerencia serviços, horários e reservas. O cliente reserva
sem conta, informando nome e e-mail, e recebe um link para consultar ou cancelar.

Este diretório (`agenda-easy/`) é o frontend. O backend (Express + Sequelize/MySQL)
fica em `../Backend`.

## Stack

- Next.js 16 (App Router) e React 19
- TypeScript (strict)
- Tailwind CSS v4 e shadcn/ui sobre `@base-ui/react`
- React Hook Form + Zod, TanStack Query, Zustand (só autenticação)
- `next-themes` (claro, escuro e sistema) e `sonner` (toasts)

## Como rodar

Pré-requisitos: Node.js 20+ e o backend em execução.

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie o arquivo de ambiente a partir do exemplo:

   ```bash
   cp .env.example .env.local
   ```

3. Ajuste as variáveis, se necessário:

   | Variável               | Uso                                                                 |
   | ---------------------- | ------------------------------------------------------------------- |
   | `NEXT_PUBLIC_API_URL`  | URL pública do backend, usada pelo navegador nas rotas públicas     |
   | `API_URL`              | URL do backend usada só no servidor (autenticação e proxy do admin) |
   | `NEXT_PUBLIC_SITE_URL` | URL pública deste frontend (metadata e links absolutos)             |

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

   Abra [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando         | O que faz                   |
| --------------- | --------------------------- |
| `npm run dev`   | Servidor de desenvolvimento |
| `npm run build` | Build de produção           |
| `npm run start` | Serve o build de produção   |
| `npm run lint`  | Roda o ESLint               |

## Autenticação

O token JWT fica somente em um cookie `httpOnly` (`agendaeasy_token`). O JavaScript do
navegador nunca o lê.
