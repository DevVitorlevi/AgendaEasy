/**
 * @swagger
 * components:
 *   schemas:
 *     Reservation:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         status:
 *           type: string
 *           enum: [pendente, aprovada, cancelada]
 *           example: pendente
 *         motivoRecusa:
 *           type: string
 *           nullable: true
 *           description: Preenchido apenas quando status é "cancelada"
 *           example: null
 *         clienteNome:
 *           type: string
 *           description: Nome informado pelo cliente ao reservar
 *           example: João Silva
 *         clienteEmail:
 *           type: string
 *           description: E-mail informado pelo cliente ao reservar
 *           example: joao@email.com
 *         cancelToken:
 *           type: string
 *           description: Token único usado pelo cliente para consultar/cancelar a reserva sem login
 *           example: 3fa85f64-5717-4562-b3fc-2c963f66afa6
 *         scheduleId:
 *           type: integer
 *           description: ID do horário reservado
 *           example: 1
 */
module.exports = (sequelize, DataTypes) => {
  const Reservation = sequelize.define(
    "Reservation",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      status: {
        type: DataTypes.ENUM("pendente", "aprovada", "cancelada"),
        defaultValue: "pendente",
      },
      motivoRecusa: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      clienteNome: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      clienteEmail: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          isEmail: true,
        },
      },
      cancelToken: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        unique: true,
      },
    },
    {
      tableName: "reservations",
      timestamps: true,
    },
  );

  Reservation.associate = (models) => {
    Reservation.belongsTo(models.Schedule, { foreignKey: "scheduleId" });
  };

  return Reservation;
};
