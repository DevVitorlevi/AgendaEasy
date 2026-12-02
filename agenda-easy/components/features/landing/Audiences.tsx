export function Audiences() {
  return (
    <section
      aria-labelledby="audiencias-title"
      className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-6xl flex-col justify-center gap-12 px-4 py-16 md:px-6"
    >
      <h2
        id="audiencias-title"
        className="max-w-2xl font-heading text-2xl font-semibold tracking-tight md:text-3xl"
      >
        Simples para quem atende e para quem reserva
      </h2>

      <div className="grid items-start gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <h3 className="font-heading text-lg font-semibold">Para o dono</h3>
          <p className="max-w-prose text-base text-muted-foreground">
            Veja as reservas recebidas em uma lista. Aprove com um toque ou
            cancele informando o motivo.
          </p>
          <div
            role="img"
            aria-label="Exemplo de lista de reservas com os botões Aprovar e Cancelar"
            className="divide-y divide-border border-y border-border"
          >
            {[
              { name: "Ana Souza", time: "10:30" },
              { name: "Bruno Lima", time: "11:15" },
            ].map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between gap-3 py-3 text-sm"
              >
                <span>
                  <span className="block font-medium">{row.name}</span>
                  <span className="font-mono text-muted-foreground tabular-nums">
                    {row.time}
                  </span>
                </span>
                <span className="flex gap-2">
                  <span className="flex h-11 items-center rounded-lg bg-primary px-4 font-medium text-primary-foreground">
                    Aprovar
                  </span>
                  <span className="flex h-11 items-center rounded-lg border border-border px-4 font-medium">
                    Cancelar
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <h3 className="font-heading text-lg font-semibold">Para o cliente</h3>
          <p className="max-w-prose text-base text-muted-foreground">
            Sem criar conta: nome, e-mail e pronto. Depois da reserva, chega um
            e-mail com o link para consultar ou cancelar.
          </p>
          <div
            role="img"
            aria-label="Exemplo de e-mail de confirmação com botão Cancelar reserva"
            className="rounded-xl bg-card p-5 ring-1 ring-foreground/10"
          >
            <p className="text-sm text-muted-foreground">
              Para: ana@exemplo.com
            </p>
            <p className="mt-1 font-heading text-base font-semibold">
              Reserva recebida
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Corte de cabelo ·{" "}
              <span className="font-mono tabular-nums">10:30</span>
            </p>
            <span className="mt-4 inline-flex h-11 items-center rounded-lg border border-border px-4 text-sm font-medium">
              Cancelar reserva
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
