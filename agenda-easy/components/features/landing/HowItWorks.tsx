import { formatDuration, formatPrice } from "@/lib/format";

const SERVICES = [
  { name: "Corte de cabelo", minutes: 45, price: 45 },
  { name: "Barba", minutes: 30, price: 30 },
];

const TIMES = ["09:00", "10:30", "14:45"];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-6xl scroll-mt-16 flex-col justify-center gap-12 px-4 py-16 md:px-6"
    >
      <div className="max-w-2xl">
        <h2
          id="como-funciona-title"
          className="font-heading text-2xl font-semibold tracking-tight md:text-3xl"
        >
          Do cadastro à reserva em três passos
        </h2>
        <p className="mt-3 text-base text-muted-foreground">
          Você configura uma vez. Depois, os clientes escolhem o horário e você
          só acompanha.
        </p>
      </div>

      <ol className="grid gap-10 md:grid-cols-3">
        <li className="flex flex-col gap-4">
          <p className="font-mono text-sm font-medium text-primary">01</p>
          <h3 className="font-heading text-lg font-semibold">
            Cadastre seus serviços
          </h3>
          <p className="text-base text-muted-foreground">
            Nome, duração e preço de cada atendimento.
          </p>
          <ul
            role="img"
            aria-label="Exemplo de lista de serviços"
            className="divide-y divide-border border-y border-border"
          >
            {SERVICES.map((service) => (
              <li
                key={service.name}
                className="flex items-center justify-between gap-3 py-3 text-sm"
              >
                <span className="font-medium">{service.name}</span>
                <span className="font-mono text-muted-foreground tabular-nums">
                  {formatDuration(service.minutes)} ·{" "}
                  {formatPrice(service.price)}
                </span>
              </li>
            ))}
          </ul>
        </li>

        <li className="flex flex-col gap-4">
          <p className="font-mono text-sm font-medium text-primary">02</p>
          <h3 className="font-heading text-lg font-semibold">
            Publique os horários
          </h3>
          <p className="text-base text-muted-foreground">
            Escolha o dia e as horas livres de cada serviço.
          </p>
          <div
            role="img"
            aria-label="Exemplo de horários livres"
            className="flex flex-wrap gap-2"
          >
            {TIMES.map((time) => (
              <span
                key={time}
                className="flex h-11 items-center rounded-lg border border-border px-4 font-mono text-sm tabular-nums"
              >
                {time}
              </span>
            ))}
          </div>
        </li>

        <li className="flex flex-col gap-4">
          <p className="font-mono text-sm font-medium text-primary">03</p>
          <h3 className="font-heading text-lg font-semibold">
            Receba as reservas
          </h3>
          <p className="text-base text-muted-foreground">
            Cada reserva chega como pendente. Você aprova ou cancela.
          </p>
          <div
            role="img"
            aria-label="Exemplo de reserva pendente de Ana Souza às 10:30"
            className="flex items-center justify-between gap-3 border-y border-border py-3 text-sm"
          >
            <span>
              <span className="block font-medium">Ana Souza</span>
              <span className="font-mono text-muted-foreground tabular-nums">
                10:30
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-warning/20 px-2.5 py-1 text-xs font-medium text-foreground">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4 text-warning"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              Pendente
            </span>
          </div>
        </li>
      </ol>
    </section>
  );
}
