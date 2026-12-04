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
  const valor = Number(preco);

  const htmlContent = `
    <p>Olá, ${escapeHtml(clienteNome)}!</p>
    <p>Sua reserva foi registrada com sucesso. Confira os detalhes:</p>
    <ul>
      <li><strong>Serviço:</strong> ${escapeHtml(servicoNome)}</li>
      <li><strong>Data:</strong> ${escapeHtml(formatDate(data))}</li>
      <li><strong>Horário:</strong> ${escapeHtml(formatTime(hora))}</li>
      <li><strong>Valor:</strong> R$ ${Number.isFinite(valor) ? valor.toFixed(2).replace(".", ",") : escapeHtml(preco)}</li>
    </ul>
    <p>Para consultar ou cancelar sua reserva, acesse:</p>
    <p><a href="${escapeHtml(cancelUrl)}">${escapeHtml(cancelUrl)}</a></p>
  `;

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
