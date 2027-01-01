import { generateDocId } from "../../utils/id.js";

export interface communityPost {
  id: string;
  userId: string;
  title: string;
  content: string;
  createdAt: string;
}

const communityPosts: communityPost[] = [];

export const communityRepository = {
  async create(userId: string, data: { title: string; content: string }) {
    const communityPost: communityPost = {
      id: generateDocId(),
      userId,
      title: data.title,
      content: data.content,
      createdAt: new Date().toISOString(),
    };

    communityPosts.push(communityPost);

    return communityPost;
  },

  async getAll() {
    return communityPosts;
  },

  async getById(id: string) {
    return (
      communityPosts.find((communityPost) => communityPost.id === id) || null
    );
  },
};
