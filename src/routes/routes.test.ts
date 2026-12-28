import { testAPI } from "../controllers/controllers.test.js";

export const testOpts = {
  schema: {
    tags: ["System"],
    summary: "Just testing something",
    description: "Returns the current health status of CANOPY API.",
    response: {
      200: {
        type: "object",
        properties: {
          data: {
            userId: { type: "string" },
            status: { type: "string" },
            name: { type: "string" },
            currentDate: { type: "string" },
          },
          date: { type: "string" },
          time: { type: "string" },
        },
      },
    },
  },
  handler: testAPI,
};
