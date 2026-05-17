import { env } from "../config/env.js";

export function notFoundHandler(request, response) {
  response.status(404).json({
    error: {
      message: `Route not found: ${request.method} ${request.originalUrl}`
    }
  });
}

export function errorHandler(error, request, response, next) {
  if (response.headersSent) {
    next(error);
    return;
  }

  const statusCode = error.statusCode ?? 500;
  const payload = {
    error: {
      message: statusCode === 500 ? "Unexpected server error" : error.message
    }
  };

  if (env.nodeEnv !== "production" && error.details) {
    payload.error.details = error.details;
  }

  if (env.nodeEnv !== "production" && error.stack) {
    payload.error.stack = error.stack;
  }

  response.status(statusCode).json(payload);
}
