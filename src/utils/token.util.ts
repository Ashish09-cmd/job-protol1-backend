import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { ApiError } from "../middleware/error-handlers/ApiError.js";

export type TokenType = "access" | "refresh";

export function signAccessToken(userId: string): string {
  return jwt.sign({ type: "access" }, env.JWT_SECRET_KEY, {
    subject: userId,
    expiresIn: "1h",
    algorithm: "HS256",
  });
}

export function signRefreshToken(userId: string): string {
  return jwt.sign({ type: "refresh" }, env.JWT_REFRESH_SECRET, {
    subject: userId,
    expiresIn: "7d",
    algorithm: "HS256",
  });
}

/** Returns the user id inside a valid token, or throws a 401. */
export function verifyToken(token: string, type: TokenType): string {
  const secret =
    type === "access" ? env.JWT_SECRET_KEY : env.JWT_REFRESH_SECRET;
  try {
    const payload = jwt.verify(token, secret, { algorithms: ["HS256"] });
    if (typeof payload === "string" || payload.type !== type || !payload.sub) {
      throw new Error("Wrong token type");
    }
    return payload.sub;
  } catch {
    throw ApiError.unauthorized("Invalid or expired token");
  }
}
