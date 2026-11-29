import type { RequestHandler } from "express";
import { ApiError } from "./error-handlers/ApiError.js";

export const notFound: RequestHandler = (req, _res, next) => {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};
