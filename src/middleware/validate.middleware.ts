import type { RequestHandler } from "express";
import type { z } from "zod";
import { ApiError } from "./error-handlers/ApiError.js";

export const validate =
  (schema: z.ZodType): RequestHandler =>
  async (req, _res, next) => {
    const result = await schema.safeParseAsync(req.body);
    if (!result.success) {
      return next(
        ApiError.badRequest(
          "Validation failed",
          result.error.issues.map((i) => ({
            field: i.path.join("."),
            message: i.message,
          })),
        ),
      );
    }
    req.body = result.data; // trimmed / lowercased values replace the raw ones
    next();
  };
