const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Agendamento de Serviços",
      version: "1.0.0",
      description:
        "API para gerenciamento de serviços, horários e reservas. " +
        "Clientes podem visualizar horários disponíveis e fazer reservas; " +
        "administradores gerenciam serviços, horários e aprovam/recusam reservas.",
    },
    servers: [
      {
        url: "http://localhost:5000/api",
        description: "Servidor local",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        RegisterInput: {
          type: "object",
          required: ["nome", "email", "senha"],
          properties: {
            nome: { type: "string", example: "João Silva" },
            email: {
              type: "string",
              format: "email",
              example: "joao@email.com",
            },
            senha: { type: "string", format: "password", example: "senha123" },
            tipo: {
              type: "string",
              enum: ["cliente", "admin"],
              example: "cliente",
            },
          },
        },
        LoginInput: {
          type: "object",
          required: ["email", "senha"],
          properties: {
            email: {
              type: "string",
              format: "email",
              example: "joao@email.com",
            },
            senha: { type: "string", format: "password", example: "senha123" },
          },
        },
        LoginResponse: {
          type: "object",
          properties: {
            token: {
              type: "string",
              example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
            },
            user: { $ref: "#/components/schemas/User" },
          },
        },
        ServiceInput: {
          type: "object",
          required: ["nome", "duracao", "preco", "profissionalId"],
          properties: {
            nome: { type: "string", example: "Corte de cabelo" },
            descricao: {
              type: "string",
              example: "Corte masculino tradicional",
            },
            duracao: { type: "integer", example: 30 },
            preco: { type: "number", format: "float", example: 45.9 },
            profissionalId: { type: "integer", example: 2 },
          },
        },
        ScheduleInput: {
          type: "object",
          required: ["data", "hora", "serviceId"],
          properties: {
            data: { type: "string", format: "date", example: "2026-08-20" },
            hora: { type: "string", example: "14:30" },
            serviceId: { type: "integer", example: 1 },
          },
        },
        ReservationInput: {
          type: "object",
          required: ["scheduleId"],
          properties: {
            scheduleId: { type: "integer", example: 1 },
          },
        },
        ReservationUpdateInput: {
          type: "object",
          required: ["status"],
          properties: {
            status: {
              type: "string",
              enum: ["aprovada", "cancelada"],
              example: "aprovada",
            },
            motivoRecusa: {
              type: "string",
              example: "Horário indisponível para o profissional",
              description: 'Usado quando status é "cancelada"',
            },
          },
        },
        Error: {
          type: "object",
          properties: {
            message: { type: "string", example: "Mensagem de erro" },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ["./routes/*.js", "./models/*.js"], // ajuste os caminhos conforme a estrutura do seu projeto
};

module.exports = swaggerJsdoc(options);
