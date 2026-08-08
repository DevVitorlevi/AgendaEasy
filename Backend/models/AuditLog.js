"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class AuditLog extends Model {
    static associate(models) {}
  }

  AuditLog.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      acao: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      detalhes: {
        type: DataTypes.TEXT,
      },
    },
    {
      sequelize,
      tableName: "audit_logs",
      timestamps: true,
    },
  );

  return AuditLog;
};
