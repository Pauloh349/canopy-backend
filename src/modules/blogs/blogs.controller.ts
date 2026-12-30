import type { FastifyRequest, FastifyReply } from "fastify";
import { blogsService } from "./blogs.service.js";

export const blogsController = {
  create: async (
    request: FastifyRequest<{ Body: { title: string; content: string } }>,
    reply: FastifyReply,
  ) => {
    const blog = await blogsService.create("user-001", request.body);
    return reply.code(201).send(blog);
  },

  getAll: async (request: FastifyRequest, reply: FastifyReply) => {
    const blogs = await blogsService.getAll();
    return reply.code(200).send(blogs);
  },

  getById: async (
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply,
  ) => {
    const { id } = request.params;
    const blog = await blogsService.getById(id);
    return reply.code(200).send(blog);
  },
};
