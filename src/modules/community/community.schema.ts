export const createCommunityPostSchema = {
  body: {
    type: "object",
    required: ["title", "content"],
    additionalProperties: false,
    properties: {
      title: {
        type: "string",
        minLength: 1,
        maxLength: 200,
      },
      content: {
        type: "string",
        minLength: 1,
      },
    },
  },
};

export const communityPostResponseSchema = {
  type: "object",
  properties: {
    id: { type: "string" },
    userId: { type: "string" },
    title: { type: "string" },
    content: { type: "string" },
    createdAt: { type: "string" },
  },
};
