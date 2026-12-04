/**
 * @swagger
 * components:
 *   schemas:
 *     Service:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         nome:
 *           type: string
 *           example: Corte de cabelo
 *         descricao:
 *           type: string
 *           example: Corte masculino tradicional
 *         duracao:
 *           type: integer
 *           description: Duração do serviço em minutos
 *           example: 30
 *         preco:
 *           type: number
 *           format: float
 *           example: 45.90
 *         profissionalId:
 *           type: integer
 *           description: ID do usuário (admin/profissional) responsável pelo serviço
 *           example: 2
 */
module.exports = (sequelize, DataTypes) => {
  const Service = sequelize.define(
    "Service",
    {
      nome: DataTypes.STRING,
      descricao: DataTypes.TEXT,
      duracao: DataTypes.INTEGER,
      preco: DataTypes.DECIMAL(10, 2),
    },
    {
      tableName: "services",
    },
  );

  Service.associate = (models) => {
    Service.belongsTo(models.User, {
      as: "profissional",
      foreignKey: "profissionalId",
    });
    Service.hasMany(models.Schedule, {
      foreignKey: "serviceId",
      as: "schedules",
    });
  };

  return Service;
};
