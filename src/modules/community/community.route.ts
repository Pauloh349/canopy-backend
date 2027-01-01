import type { FastifyInstance } from "fastify";
import { communityController } from "./community.controller.js";
import {
  createCommunityPostSchema,
  communityPostResponseSchema,
} from "./community.schema.js";

export default async function communityRoutes(app: FastifyInstance) {
  app.post("/", {
    schema: {
      tags: ["Community posts"],
      summary: "Create a Community post",
      ...createCommunityPostSchema,
      response: {
        201: communityPostResponseSchema,
      },
    },
    handler: communityController.create,
  });

  app.get("/", {
    schema: {
      tags: ["Community posts"],
      summary: "Get all Community posts",
      response: {
        200: {
          type: "array",
          items: communityPostResponseSchema,
        },
      },
    },
    handler: communityController.getAll,
  });

  app.get("/:id", {
    schema: {
      tags: ["Community posts"],
      summary: "Get a single Community post by id",
      params: {
        type: "object",
        required: ["id"],
        properties: {
          id: { type: "string" },
        },
      },
      response: {
        200: communityPostResponseSchema,
      },
    },

    handler: communityController.getById,
  });
}
