/**
 * @swagger
 * components:
 *   schemas:
 *     Schedule:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         data:
 *           type: string
 *           format: date
 *           example: 2026-08-20
 *         hora:
 *           type: string
 *           example: "14:30"
 *         status:
 *           type: string
 *           enum: [disponível, reservado]
 *           example: disponível
 *         serviceId:
 *           type: integer
 *           description: ID do serviço ao qual este horário está vinculado
 *           example: 1
 */
module.exports = (sequelize, DataTypes) => {
  const Schedule = sequelize.define('Schedule', {
    data: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    hora: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('disponível', 'reservado'),
      defaultValue: 'disponível',
    },
  }, {
    tableName: 'schedules',
    timestamps: true,
  });

  Schedule.associate = (models) => {
    Schedule.belongsTo(models.Service, {
      foreignKey: 'serviceId',
      as: 'service',
    });
  };

  return Schedule;
};
