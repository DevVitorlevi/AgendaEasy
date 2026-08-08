const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendReservationConfirmationEmail({
  clienteNome,
  clienteEmail,
  servicoNome,
  data,
  hora,
  preco,
  cancelToken,
}) {
  const cancelUrl = `${process.env.FRONTEND_URL}/reservas/${cancelToken}`;

  await transporter.sendMail({
    from: process.env.SMTP_FROM || '"AgendaEasy" <no-reply@agendaeasy.com>',
    to: clienteEmail,
    subject: "Confirmação da sua reserva — AgendaEasy",
    html: `
      <p>Olá, ${clienteNome}!</p>
      <p>Sua reserva foi registrada com sucesso. Confira os detalhes:</p>
      <ul>
        <li><strong>Serviço:</strong> ${servicoNome}</li>
        <li><strong>Data:</strong> ${data}</li>
        <li><strong>Horário:</strong> ${hora}</li>
        <li><strong>Valor:</strong> R$ ${Number(preco).toFixed(2)}</li>
      </ul>
      <p>Para consultar ou cancelar sua reserva, acesse:</p>
      <p><a href="${cancelUrl}">${cancelUrl}</a></p>
    `,
  });
}

module.exports = { sendReservationConfirmationEmail };
