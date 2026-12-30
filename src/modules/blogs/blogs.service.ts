import { blogsRepository } from "./blogs.repository.js";

export const blogsService = {
  async create(userId: string, data: { title: string; content: string }) {
    if (!data.title.trim()) {
      throw new Error("Blog title is required");
    }

    if (!data.content.trim()) {
      throw new Error("Blog content is required");
    }

    return blogsRepository.create(userId, data);
  },

  async getAll() {
    return blogsRepository.getAll();
  },

  async getById(id: string) {
    const blog = await blogsRepository.getById(id);
    if (!blog) {
      throw new Error("Blog not found");
    }

    return blog;
  },
};
