import type { FastifyInstance } from "fastify";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";

export async function registerSwagger(app: FastifyInstance) {
  // Register OpenAPI specification generator.
  await app.register(swagger, {
    openapi: {
      openapi: "3.0.3",
      info: {
        title: "CANOPY API",
        description: "API for the CANOPY student's platform.",
        version: "1.0.0",
      },
      servers: [
        {
          url: "http://localhost:3000",
          description: "Server endpoints",
        },
      ],
      tags: [
        {
          name: "System",
          description: "System and health endpoints",
        },
        {
          name: "Resources",
          description: "Academic learning resources",
        },
        {
          name: "Community posts",
          description: "What students share as news, announcements",
        },
        {
          name: "Users",
          description: "User account operations",
        },
      ],
    },
  });
}

export async function registerSwaggerUI(app: FastifyInstance) {
  await app.register(swaggerUI, {
    routePrefix: "/docs",
    uiConfig: {
      docExpansion: "none",
      deepLinking: true,
    },
  });
}
