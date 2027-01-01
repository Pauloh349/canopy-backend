import { communityRepository } from "./community.repository.js";

export const communityService = {
  async create(userId: string, data: { title: string; content: string }) {
    if (!data.title.trim()) {
      throw new Error("title is required");
    }

    if (!data.content.trim()) {
      throw new Error("content is required");
    }

    return communityRepository.create(userId, data);
  },

  async getAll() {
    return communityRepository.getAll();
  },

  async getById(id: string) {
    const communityPost = await communityRepository.getById(id);
    if (!communityPost) {
      throw new Error("Post not found");
    }

    return communityPost;
  },
};
