const { Sequelize } = require("sequelize");
require("dotenv").config();

const options = { dialect: "postgres", logging: false };
const isProduction = process.env.NODE_ENV === "production";

const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
      ...options,
      dialectOptions: isProduction
        ? { ssl: { require: true, rejectUnauthorized: true } }
        : {},
    })
  : new Sequelize(
      process.env.DB_NAME,
      process.env.DB_USER,
      process.env.DB_PASSWORD,
      {
        ...options,
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT) || 5432,
      },
    );

module.exports = sequelize;
