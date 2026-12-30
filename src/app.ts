import Fastify from "fastify";
import helmet from "@fastify/helmet";
import cors from "@fastify/cors";
import { registerSwagger, registerSwaggerUI } from "./plugins/swagger.js";
import { healthOpts } from "./routes/routes.health.js";
import { testOpts } from "./routes/routes.test.js";
import blogsRoutes from "./modules/blogs/blogs.route.js";

export async function buildApp() {
  const app = Fastify({ logger: true });
  await app.register(helmet);

  await app.register(cors, {
    origin: "*",
  });

  //register swagger before routes to ensure that the OpenAPI specification is generated correctly
  await registerSwagger(app);

  app.register(blogsRoutes, { prefix: "/api/v1/blogs" });

  // app.get("/api/v1/health", healthOpts);
  // app.get("/api/v1/test", testOpts);

  // app.post<{ Body: { a: number; b: number; c: number } }>(
  //   "/api/v1/add",
  //   async (request, reply) => {
  //     const { a, b, c } = request.body;
  //     const sum = Number(a) + Number(b);

  //     const response = await fetch(`${process.env.BASE_URL}/api/v1/mult`, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ sum, c }),
  //     });
  //     return await response.json();
  //   },
  // );

  // app.post<{ Body: { sum: number; c: number } }>(
  //   "/api/v1/mult",
  //   async (request, response) => {
  //     const { sum, c } = request.body;
  //     return { product: sum * c };
  //   },
  // );

  await registerSwaggerUI(app);

  return app;
}
