import Fastify from "fastify";
import helmet from "@fastify/helmet";
import cors from "@fastify/cors";
import { registerSwagger, registerSwaggerUI } from "./plugins/swagger.js";
import communityRoutes from "./modules/community/community.route.js";

export async function buildApp() {
  const app = Fastify({ logger: true });
  await app.register(helmet);

  await app.register(cors, {
    origin: "*",
  });

  const isDev = process.env.NODE_ENV !== "production";

  //register swagger before routes to ensure that the OpenAPI specification is generated correctly
  if (isDev) {
    await registerSwagger(app);
  }

  app.register(communityRoutes, { prefix: "/api/v1/community" });

  app.get(
    "/api/v1/health",
    { schema: { tags: ["System"], summary: "Health endpoint" } },
    () => {
      return {
        message: "Server is running",
      };
    },
  );

  if (isDev) {
    await registerSwaggerUI(app);
  }

  return app;
}
