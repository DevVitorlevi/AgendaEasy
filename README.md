# AgendaEasy

[![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?logo=shadcnui&logoColor=white)](https://ui.shadcn.com)
[![Base UI](https://img.shields.io/badge/Base_UI-161618)](https://base-ui.com)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?logo=reactquery&logoColor=white)](https://tanstack.com/query)
[![Zod](https://img.shields.io/badge/Zod-3E67B1?logo=zod&logoColor=white)](https://zod.dev)

[![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)](https://expressjs.com)
[![Sequelize](https://img.shields.io/badge/Sequelize_6-52B0E7?logo=sequelize&logoColor=white)](https://sequelize.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org)

[![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)](https://www.docker.com)

Reservas online para pequenos negócios, como salões, barbearias, consultórios e estúdios.
O cliente reserva sem criar conta; o estabelecimento gerencia serviços, horários e reservas em um painel próprio.

**Demo:** https://agenda-easy-coral.vercel.app

> A demo usa planos gratuitos: o primeiro acesso pode demorar, e o e-mail de confirmação pode cair no spam.

## Funcionalidades

**Cliente (sem login)**

- Catálogo de serviços com busca e filtros
- Reserva com nome e e-mail
- E-mail de confirmação com link para consultar ou cancelar

**Estabelecimento**

- Cadastro e login
- Gestão de serviços e horários
- Aprovação e cancelamento de reservas, com motivo
- Cada conta vê e altera apenas os próprios dados

## Tecnologias

| Camada   | Tecnologias                                                  |
| -------- | ------------------------------------------------------------ |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui |
| Backend  | Node.js, Express 5, Sequelize 6, JWT                         |
| Banco    | PostgreSQL                                                   |
| E-mail   | Brevo (API HTTP)                                             |
| Deploy   | Vercel (frontend), Render (backend), Neon (banco)            |

## Estrutura

```text
Backend/       API REST
agenda-easy/   Aplicação web (Next.js)
```

## Como rodar localmente

Pré-requisitos: Node.js 20.9+ e Docker.

### 1. Backend

```bash
cd Backend
npm install
cp .env.example .env
docker compose up -d
npm run dev
```

Antes do `npm run dev`, preencha o `.env`. Para o banco do Docker:

| Variável      | Valor local     |
| ------------- | --------------- |
| `DB_NAME`     | `agendaeasy`    |
| `DB_USER`     | `agendaeasy`    |
| `DB_PASSWORD` | `agendaeasy123` |
| `DB_HOST`     | `localhost`     |
| `DB_PORT`     | `5432`          |
| `JWT_SECRET`  | um segredo seu  |

Deixe `DATABASE_URL` vazia no local. Para enviar e-mails, preencha também `BREVO_API_KEY`,
`MAIL_FROM_EMAIL`, `MAIL_FROM_NAME` e `FRONTEND_URL`. Sem eles, a reserva funciona, mas o e-mail não é enviado.

A API roda em `http://localhost:5000` e a documentação em `/api-docs`.

### 2. Frontend

Em outro terminal, siga o [README do frontend](agenda-easy/README.md).

## Deploy

| Serviço | Configuração                                                              |
| ------- | ------------------------------------------------------------------------- |
| Neon    | Banco PostgreSQL                                                          |
| Render  | Root `Backend`, build `npm ci`, start `npm start`, health check `/health` |
| Vercel  | Root `agenda-easy`                                                        |

No Render: `NODE_ENV=production`, `DATABASE_URL`, `JWT_SECRET`, `BREVO_API_KEY`,
`MAIL_FROM_EMAIL`, `MAIL_FROM_NAME` e `FRONTEND_URL`.
Segredos ficam somente nas variáveis do host.
