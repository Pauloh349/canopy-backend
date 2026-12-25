import { generateUserId } from "../utils/id.js";

export const checkHealth = () => {
  const date = new Date();
  return {
    userId: generateUserId(),
    status: "ok",
    name: "CANOPY API",
    currentDate:
      date.getDate() +
      " " +
      date.toLocaleString("default", { month: "short" }) +
      " " +
      date.getFullYear() +
      " " +
      date.getHours() +
      ":" +
      date.getMinutes() +
      ":" +
      date.getSeconds(),
  };
};
