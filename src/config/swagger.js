const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Library Public API",
      version: "1.0.0",
      description:
        "API publik untuk manajemen perpustakaan (User, Category, Book, Borrowing) — Capstone Project Bootcamp Neo Telemetri 2026",
    },
    servers: [
      {
        url: process.env.SWAGGER_SERVER_URL || "http://localhost:3000",
        description: "Server aktif",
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
        User: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            name: { type: "string", example: "Budi Santoso" },
            email: { type: "string", example: "budi@example.com" },
            role: { type: "string", enum: ["USER", "ADMIN"], example: "USER" },
          },
        },
        Category: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            name: { type: "string", example: "Fiksi" },
          },
        },
        Book: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            title: { type: "string", example: "Laskar Pelangi" },
            author: { type: "string", example: "Andrea Hirata" },
            stock: { type: "integer", example: 5 },
            categoryId: { type: "integer", example: 1 },
          },
        },
        Borrowing: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            userId: { type: "integer", example: 2 },
            bookId: { type: "integer", example: 3 },
            borrowDate: { type: "string", format: "date-time" },
            returnDate: { type: "string", format: "date-time", nullable: true },
            status: { type: "string", example: "BORROWED" },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: { type: "string", example: "Pesan error" },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ["./src/routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;