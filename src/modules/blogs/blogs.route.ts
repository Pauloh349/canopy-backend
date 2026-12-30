import type { FastifyInstance } from "fastify";
import { blogsController } from "./blogs.controller.js";
import { createBlogSchema, blogResponseSchema } from "./blogs.schema.js";

export default async function blogsRoutes(app: FastifyInstance) {
  app.post("/", {
    schema: {
      ...createBlogSchema,
      response: {
        201: blogResponseSchema,
      },
    },
    handler: blogsController.create,
  });

  app.get("/", {
    schema: {
      response: {
        200: {
          type: "array",
          items: blogResponseSchema,
        },
      },
    },
    handler: blogsController.getAll,
  });

  app.get("/:id", {
    schema: {
      params: {
        type: "object",
        required: ["id"],
        properties: {
          id: { type: "string" },
        },
      },
      response: {
        200: blogResponseSchema,
      },
    },

    handler: blogsController.getById,
  });
}
