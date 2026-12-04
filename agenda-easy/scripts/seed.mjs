const API = process.env.SEED_API_URL ?? "http://localhost:5000/api";
const PASSWORD = process.env.SEED_PASSWORD;

if (!PASSWORD || PASSWORD.length < 6) {
  throw new Error("Defina SEED_PASSWORD com pelo menos 6 caracteres.");
}
if (
  !["localhost", "127.0.0.1"].includes(new URL(API).hostname) &&
  !process.env.SEED_ALLOW_REMOTE
) {
  throw new Error("API remota: defina SEED_ALLOW_REMOTE=1 para confirmar.");
}

const ACCOUNTS = [
  {
    nome: "Studio Aurora (demo)",
    email: "aurora@example.com",
    services: [
      ["Corte feminino", 60, 90],
      ["Corte masculino", 30, 45],
      ["Escova", 45, 60],
      ["Coloração", 120, 180],
      ["Hidratação", 45, 75],
      ["Luzes", 150, 260],
      ["Manicure", 40, 35],
      ["Pedicure", 50, 45],
      ["Design de sobrancelhas", 30, 40],
      ["Maquiagem", 60, 150],
      ["Penteado", 60, 120],
      ["Progressiva", 180, 220],
    ],
  },
  {
    nome: "Barbearia Central (demo)",
    email: "central@example.com",
    services: [
      ["Corte degradê", 40, 40],
      ["Barba completa", 30, 30],
      ["Corte e barba", 60, 65],
      ["Corte infantil", 30, 35],
      ["Pigmentação de barba", 30, 40],
      ["Acabamento", 15, 20],
      ["Relaxamento capilar", 60, 70],
      ["Limpeza facial", 45, 55],
    ],
  },
  {
    nome: "Espaço Bem-Estar (demo)",
    email: "bemestar@example.com",
    services: [
      ["Massagem relaxante", 60, 110],
      ["Drenagem linfática", 60, 120],
      ["Reflexologia", 45, 85],
      ["Limpeza de pele", 75, 130],
      ["Quick massage", 20, 40],
      ["Pilates individual", 50, 90],
    ],
  },
];

const TIMES = ["09:00", "14:30"];

async function request(path, { method = "GET", token, body } = {}) {
  const response = await fetch(`${API}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      `${method} ${path.split("/")[1]}: ${response.status} ${data.message ?? ""}`,
    );
  }
  return data;
}

async function authenticate({ nome, email }) {
  try {
    return await request("/auth/login", {
      method: "POST",
      body: { email, senha: PASSWORD },
    });
  } catch {
    return request("/auth/register", {
      method: "POST",
      body: { nome, email, senha: PASSWORD },
    });
  }
}

function dateInDays(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

for (const [accountIndex, account] of ACCOUNTS.entries()) {
  const { token, user } = await authenticate(account);
  const existing = await request("/services?page=1&limit=1", { token });
  if (existing.total > 0) {
    process.stdout.write(`${account.email}: já tem serviços, pulando.\n`);
    continue;
  }

  const scheduleIds = [];
  for (const [index, [nome, duracao, preco]] of account.services.entries()) {
    const created = await request("/services", {
      method: "POST",
      token,
      body: {
        nome,
        duracao,
        preco,
        descricao: `${nome} com horário marcado.`,
        profissionalId: user.id,
      },
    });
    const serviceId = created.id ?? created.service?.id;

    for (const offset of [1, 3, 7]) {
      for (const hora of TIMES) {
        const schedule = await request("/schedules", {
          method: "POST",
          token,
          body: { serviceId, data: dateInDays(offset + (index % 3)), hora },
        });
        scheduleIds.push(schedule.id ?? schedule.schedule?.id);
      }
    }
  }

  if (accountIndex === 0) {
    for (let i = 0; i < 14; i++) {
      const scheduleId = scheduleIds[(i % 12) * 6 + Math.floor(i / 12)];
      const { reserva } = await request("/reservations", {
        method: "POST",
        body: {
          scheduleId,
          clienteNome: `Cliente Teste ${i + 1}`,
          clienteEmail: `cliente${i + 1}@example.com`,
        },
      });
      const status = ["pendente", "aprovada", "cancelada"][i % 3];
      if (status !== "pendente") {
        await request(`/reservations/${reserva.id}`, {
          method: "PUT",
          token,
          body: {
            status,
            ...(status === "cancelada" && {
              motivoRecusa: "Cancelamento de teste",
            }),
          },
        });
      }
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }
  }

  process.stdout.write(`${account.email}: concluído.\n`);
}
