import type { z } from "zod";
import { ApiError } from "../middleware/error-handlers/ApiError.js";

export function parseQuery<T extends z.ZodType>(
  schema: T,
  input: unknown,
): z.infer<T> {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw ApiError.badRequest(
      "Validation failed",
      result.error.issues.map((i) => ({
        field: i.path.join("."),
        message: i.message,
      })),
    );
  }
  return result.data;
}
