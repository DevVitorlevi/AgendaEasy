# AgendaEasy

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
