import { checkHealth } from "../controllers/controllers.health.js";

export const healthOpts = {
  schema: {
    tags: ["System"],
    summary: "Check API health",
    description: "Returns the current health status of CANOPY API.",
    response: {
      200: {
        type: "object",
        properties: {
          userId: { type: "string" },
          status: { type: "string" },
          name: { type: "string" },
          currentDate: { type: "string" },
        },
      },
    },
  },
  handler: checkHealth,
};
