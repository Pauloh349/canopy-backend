import { generateDocId } from "../../utils/id.js";

export interface Blog {
  id: string;
  userId: string;
  title: string;
  content: string;
  createdAt: string;
}

const blogs: Blog[] = [];

export const blogsRepository = {
  async create(userId: string, data: { title: string; content: string }) {
    const blog: Blog = {
      id: generateDocId(),
      userId,
      title: data.title,
      content: data.content,
      createdAt: new Date().toISOString(),
    };

    blogs.push(blog);

    return blog;
  },

  async getAll() {
    return blogs;
  },

  async getById(id: string) {
    return blogs.find((blog) => blog.id === id) || null;
  },
};
