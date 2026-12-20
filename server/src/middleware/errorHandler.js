import { env } from "../config/env.js";

export function errorHandler(error, _req, res, _next) {
  const statusCode = error.statusCode || 500;
  const message = statusCode === 500 && env.nodeEnv === "production"
    ? "Internal server error."
    : error.message || "Something went wrong.";

  if (statusCode >= 500) {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message
  });
}
