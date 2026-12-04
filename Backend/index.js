const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
require("dotenv").config();

const sequelize = require("./config/database");
const swaggerSpec = require("./config/swagger");
const authRoutes = require("./routes/authRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const scheduleRoutes = require("./routes/scheduleRoutes");
const reservationRoutes = require("./routes/reservationRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/reservations", reservationRoutes);
app.get("/health", (req, res) => res.sendStatus(200));

sequelize
  .authenticate()
  .then(() => console.log("✅ Banco conectado com sucesso!"))
  .catch((err) => console.error("❌ Falha ao conectar banco:", err));

sequelize
  .sync()
  .then(() => console.log("✅ Tabelas sincronizadas com sucesso!"))
  .catch((err) => console.error("❌ Erro sincronizando tabelas:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📚 Documentação Swagger em http://localhost:${PORT}/api-docs`);
});
