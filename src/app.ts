import Fastify from "fastify";
import helmet from "@fastify/helmet";
import cors from "@fastify/cors";
import { registerSwagger, registerSwaggerUI } from "./plugins/swagger.js";

export async function buildApp() {
  const app = Fastify({
    logger: true,
  });

  await app.register(helmet);

  await app.register(cors, {
    origin: "*",
  });

  //register swagger before routes to ensure that the OpenAPI specification is generated correctly
  await registerSwagger(app);

  app.get(
    "/api/v1/health",
    {
      schema: {
        tags: ["System"],
        summary: "Check API health",
        description: "Returns the current health status of CANOPY API.",
        response: {
          200: {
            type: "object",
            properties: {
              status: { type: "string" },
              name: { type: "string" },
            },
          },
        },
      },
    },
    async () => {
      return {
        status: "ok",
        name: "CANOPY API",
      };
    },
  );

  app.get("/test", async () => {
    const data = await fetch("https://jsonplaceholder.typicode.com/comments");
    const json = await data.json();
    return {
      data: json,
      message: "I am just testing",
    };
  });

  await registerSwaggerUI(app);

  return app;
}
