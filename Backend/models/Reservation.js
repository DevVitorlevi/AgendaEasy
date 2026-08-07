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
 *         userId:
 *           type: integer
 *           description: ID do cliente que fez a reserva
 *           example: 3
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
    },
    {
      tableName: "reservations",
      timestamps: true,
    },
  );

  Reservation.associate = (models) => {
    Reservation.belongsTo(models.User, { foreignKey: "userId", as: "cliente" });
    Reservation.belongsTo(models.Schedule, { foreignKey: "scheduleId" });
  };

  return Reservation;
};
