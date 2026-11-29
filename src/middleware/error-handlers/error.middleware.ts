import type { ErrorRequestHandler } from "express";
import { ApiError } from "./ApiError.js";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ApiError && err.isOperational) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.errors && { errors: err.errors }),
    });
  }
  console.error(err);
  res.status(500).json({ success: false, message: "Internal server error" });
};
