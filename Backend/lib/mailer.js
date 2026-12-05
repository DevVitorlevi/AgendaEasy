const BREVO_URL = "https://api.brevo.com/v3/smtp/email";
const REQUEST_TIMEOUT_MS = 10000;

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value));
  return match ? `${match[3]}/${match[2]}/${match[1]}` : String(value);
}

function formatTime(value) {
  const match = /^(\d{2}:\d{2})/.exec(String(value));
  return match ? match[1] : String(value);
}

function formatPrice(value) {
  const number = Number(value);
  return Number.isFinite(number)
    ? `R$ ${number.toFixed(2).replace(".", ",")}`
    : String(value);
}

function buildHtml({ clienteNome, details, cancelUrl }) {
  const safeUrl = escapeHtml(cancelUrl);
  const rows = details
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #e5e5ea;color:#62626e;font-size:14px;">${label}</td>
          <td align="right" style="padding:12px 0 12px 16px;border-bottom:1px solid #e5e5ea;color:#12121a;font-size:16px;font-weight:600;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");

  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
  </head>
  <body style="margin:0;padding:0;background:#f4f4f8;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f8;">
      <tr>
        <td align="center" style="padding:24px 12px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border:1px solid #e5e5ea;border-radius:12px;">
            <tr>
              <td style="background:#4338ca;border-radius:12px 12px 0 0;padding:20px 24px;color:#ffffff;font-size:20px;font-weight:700;">AgendaEasy</td>
            </tr>
            <tr>
              <td style="padding:24px;">
                <h1 style="margin:0 0 8px;color:#12121a;font-size:22px;">Reserva registrada</h1>
                <p style="margin:0 0 16px;color:#44444f;font-size:16px;line-height:1.5;">Olá, ${escapeHtml(clienteNome)}! Confira os detalhes da sua reserva.</p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}
                </table>
                <table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin:24px auto;">
                  <tr>
                    <td style="background:#f9704a;border-radius:10px;">
                      <a href="${safeUrl}" style="display:inline-block;padding:14px 28px;color:#1c0f0c;font-size:16px;font-weight:700;text-decoration:none;">Ver minha reserva</a>
                    </td>
                  </tr>
                </table>
                <p style="margin:0;color:#62626e;font-size:13px;line-height:1.5;">Pelo link você consulta ou cancela a reserva. Se o botão não abrir, copie este endereço:<br>
                  <a href="${safeUrl}" style="color:#4338ca;word-break:break-all;">${safeUrl}</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function sendReservationConfirmationEmail({
  clienteNome,
  clienteEmail,
  servicoNome,
  data,
  hora,
  preco,
  cancelToken,
}) {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.MAIL_FROM_EMAIL;
  const frontendUrl = (process.env.FRONTEND_URL || "").replace(/\/+$/, "");

  if (!apiKey || !senderEmail || !frontendUrl) {
    throw new Error(
      "Configuração de e-mail incompleta (BREVO_API_KEY, MAIL_FROM_EMAIL, FRONTEND_URL).",
    );
  }

  const cancelUrl = `${frontendUrl}/reservas/${encodeURIComponent(cancelToken)}`;
  const details = [
    ["Serviço", servicoNome],
    ["Data", formatDate(data)],
    ["Horário", formatTime(hora)],
    ["Valor", formatPrice(preco)],
  ];

  const htmlContent = buildHtml({ clienteNome, details, cancelUrl });
  const textContent = [
    `Olá, ${clienteNome}!`,
    "Sua reserva foi registrada.",
    ...details.map(([label, value]) => `${label}: ${value}`),
    `Consultar ou cancelar: ${cancelUrl}`,
  ].join("\n");

  const response = await fetch(BREVO_URL, {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: {
        name: process.env.MAIL_FROM_NAME || "AgendaEasy",
        email: senderEmail,
      },
      to: [{ email: clienteEmail, name: clienteNome }],
      subject: "Confirmação da sua reserva — AgendaEasy",
      htmlContent,
      textContent,
    }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    const detail = await response.json().catch(() => ({}));
    console.error(
      `[mailer] Brevo recusou o envio: ${response.status} ${detail.code ?? ""} ${detail.message ?? ""}`.trim(),
    );
    throw new Error(`Falha ao enviar e-mail (HTTP ${response.status}).`);
  }
}

module.exports = { sendReservationConfirmationEmail };
