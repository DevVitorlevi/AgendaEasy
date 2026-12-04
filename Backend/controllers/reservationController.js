const { Op } = require("sequelize");
const { Schedule, Reservation, User, Service, AuditLog } = require("../models");
const { sendReservationConfirmationEmail } = require("../lib/mailer");

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

exports.createReservation = async (req, res) => {
  const { scheduleId, clienteNome } = req.body;
  const clienteEmail =
    typeof req.body.clienteEmail === "string"
      ? req.body.clienteEmail.trim().toLowerCase()
      : "";

  if (!scheduleId || !clienteNome || !clienteEmail) {
    return res.status(400).json({
      message: "scheduleId, clienteNome e clienteEmail são obrigatórios",
    });
  }

  if (!Number.isInteger(Number(scheduleId))) {
    return res.status(400).json({ message: "Horário não disponível" });
  }

  try {
    const horario = await Schedule.findByPk(scheduleId, {
      include: { model: Service, as: "service" },
    });

    if (!horario || horario.status === "reservado") {
      return res.status(400).json({ message: "Horário não disponível" });
    }

    const existing = await Reservation.findOne({
      where: { clienteEmail, status: { [Op.ne]: "cancelada" } },
      include: [
        {
          model: Schedule,
          where: {
            data: horario.data,
            hora: horario.hora,
            serviceId: horario.serviceId,
          },
        },
      ],
    });

    if (existing) {
      return res.status(400).json({
        message: "Você já tem uma reserva para esse serviço, dia e horário.",
      });
    }

    const reserva = await Reservation.create({
      clienteNome,
      clienteEmail,
      scheduleId,
    });

    await horario.update({ status: "reservado" });

    await AuditLog.create({
      userId: null,
      acao: "Criou reserva",
      detalhes: `Reserva ID: ${reserva.id}, Schedule ID: ${scheduleId}, Cliente: ${clienteEmail}`,
    });

    try {
      await sendReservationConfirmationEmail({
        clienteNome,
        clienteEmail,
        servicoNome: horario.service.nome,
        data: horario.data,
        hora: horario.hora,
        preco: horario.service.preco,
        cancelToken: reserva.cancelToken,
      });
    } catch (emailError) {
      console.error("Erro ao enviar e-mail de confirmação:", emailError);
    }

    res.status(201).json({ message: "Reserva realizada com sucesso", reserva });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao criar reserva" });
  }
};

exports.getReservations = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows: reservas } = await Reservation.findAndCountAll({
      distinct: true,
      include: [
        {
          model: Schedule,
          required: true,
          include: [
            {
              model: Service,
              as: "service",
              required: true,
              where: { profissionalId: req.user.id },
              include: [
                { model: User, as: "profissional", attributes: ["id", "nome"] },
              ],
            },
          ],
        },
      ],
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });

    res.json({
      total: count,
      page,
      totalPages: Math.ceil(count / limit),
      reservas,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao buscar reservas" });
  }
};

exports.getReservationByToken = async (req, res) => {
  const { cancelToken } = req.params;

  if (!UUID_RE.test(cancelToken)) {
    return res.status(404).json({ message: "Reserva não encontrada" });
  }

  try {
    const reserva = await Reservation.findOne({
      where: { cancelToken },
      include: [
        {
          model: Schedule,
          include: [{ model: Service, as: "service" }],
        },
      ],
    });

    if (!reserva) {
      return res.status(404).json({ message: "Reserva não encontrada" });
    }

    res.json(reserva);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao buscar reserva" });
  }
};

exports.updateReservationByToken = async (req, res) => {
  const { cancelToken } = req.params;
  const { status } = req.body;

  if (status !== "cancelada") {
    return res
      .status(400)
      .json({ message: "Só é possível cancelar a reserva por este link" });
  }

  if (!UUID_RE.test(cancelToken)) {
    return res.status(404).json({ message: "Reserva não encontrada" });
  }

  try {
    const reserva = await Reservation.findOne({
      where: { cancelToken },
      include: Schedule,
    });

    if (!reserva) {
      return res.status(404).json({ message: "Reserva não encontrada" });
    }

    await reserva.Schedule.update({ status: "disponível" });
    await reserva.update({ status: "cancelada", motivoRecusa: null });

    await AuditLog.create({
      userId: null,
      acao: "Cliente cancelou reserva",
      detalhes: `Reserva ID: ${reserva.id}`,
    });

    res.json({ message: "Reserva cancelada com sucesso", reserva });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao cancelar reserva" });
  }
};

exports.updateReservation = async (req, res) => {
  const { id } = req.params;
  const { status, motivoRecusa } = req.body;

  try {
    const reserva = await Reservation.findOne({
      where: { id },
      include: [
        {
          model: Schedule,
          required: true,
          include: [
            {
              model: Service,
              as: "service",
              required: true,
              where: { profissionalId: req.user.id },
              attributes: ["id"],
            },
          ],
        },
      ],
    });

    if (!reserva) {
      return res.status(404).json({ message: "Reserva não encontrada" });
    }

    if (status === "cancelada") {
      await reserva.Schedule.update({ status: "disponível" });
    }

    await reserva.update({
      status,
      motivoRecusa: status === "cancelada" ? motivoRecusa : null,
    });

    await AuditLog.create({
      userId: req.user.id,
      acao: `Admin atualizou reserva para ${status}`,
      detalhes: `Reserva ID: ${reserva.id}${motivoRecusa ? ", Motivo: " + motivoRecusa : ""}`,
    });

    res.json({ message: `Reserva ${status}`, reserva });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao atualizar reserva" });
  }
};
