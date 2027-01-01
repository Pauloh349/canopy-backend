import type { FastifyRequest, FastifyReply } from "fastify";
import { communityService } from "./community.service.js";
import { generateDocId } from "../../utils/id.js";

export const communityController = {
  create: async (
    request: FastifyRequest<{ Body: { title: string; content: string } }>,
    reply: FastifyReply,
  ) => {
    const communityPost = await communityService.create(
      generateDocId(),
      request.body,
    );
    return reply.code(201).send(communityPost);
  },

  getAll: async (_request: FastifyRequest, reply: FastifyReply) => {
    const communityPosts = await communityService.getAll();
    return reply.code(200).send(communityPosts);
  },

  getById: async (
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply,
  ) => {
    const { id } = request.params;
    const communityPost = await communityService.getById(id);
    return reply.code(200).send(communityPost);
  },
};
