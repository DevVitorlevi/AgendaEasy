const express = require("express");
const router = express.Router();
const reservationController = require("../controllers/reservationController");
const auth = require("../middlewares/authMiddleware");
const allowRoles = require("../middlewares/roleMiddleware");

/**
 * @swagger
 * tags:
 *   name: Reservations
 *   description: Reservas de horários feitas pelos clientes
 */

/**
 * @swagger
 * /reservations:
 *   post:
 *     summary: Cliente cria uma nova reserva
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ReservationInput'
 *     responses:
 *       201:
 *         description: Reserva criada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reservation'
 *       400:
 *         description: Horário indisponível ou já reservado pelo cliente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post(
  "/",
  auth,
  allowRoles("cliente"),
  reservationController.createReservation,
);

/**
 * @swagger
 * /reservations/minhas-reservas:
 *   get:
 *     summary: Cliente lista suas próprias reservas
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de reservas do cliente autenticado
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Reservation'
 */
router.get(
  "/minhas-reservas",
  auth,
  allowRoles("cliente"),
  reservationController.getMyReservations,
);

/**
 * @swagger
 * /reservations:
 *   get:
 *     summary: Admin lista todas as reservas (paginado)
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Número da página
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Itens por página
 *     responses:
 *       200:
 *         description: Lista paginada de reservas
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                   example: 20
 *                 page:
 *                   type: integer
 *                   example: 1
 *                 totalPages:
 *                   type: integer
 *                   example: 2
 *                 reservas:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Reservation'
 *       403:
 *         description: Usuário não autorizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get(
  "/",
  auth,
  allowRoles("admin"),
  reservationController.getReservations,
);

/**
 * @swagger
 * /reservations/{id}:
 *   put:
 *     summary: Atualiza o status de uma reserva (cliente cancela a própria; admin aprova ou cancela qualquer uma)
 *     tags: [Reservations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da reserva
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ReservationUpdateInput'
 *     responses:
 *       200:
 *         description: Reserva atualizada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Reservation'
 *       403:
 *         description: Usuário não autorizado a alterar esta reserva
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Reserva não encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put(
  "/:id",
  auth,
  allowRoles("admin"),
  reservationController.updateReservation,
);

module.exports = router;
