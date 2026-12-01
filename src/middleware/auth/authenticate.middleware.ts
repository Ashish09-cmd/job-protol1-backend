import type { RequestHandler } from "express";
import { loadAuthenticatedUser } from "../../modules/auth/auth-user.loader.js";
import { verifyToken } from "../../utils/token.util.js";
import { ApiError } from "../error-handlers/ApiError.js";

export const authenticate: RequestHandler = async (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    throw ApiError.unauthorized("Authentication required");
  }

  const userId = verifyToken(header.slice(7), "access");
  const user = await loadAuthenticatedUser(userId);
  if (!user) throw ApiError.unauthorized("User no longer exists");

  req.user = user;
  next();
};
