import { Router } from "express";
import { authenticate } from "../../middleware/auth/authenticate.middleware.js";
import { authLimiter } from "../../middleware/rate-limiters/auth.rate-limiter.js";
import { validate } from "../../middleware/validate.middleware.js";
import { AuthController } from "./auth.controller.js";
import {
  loginSchema,
  refreshSchema,
  registerSeekerSchema,
} from "./auth.validation.js";

const router = Router();

router.post(
  "/register/seeker",
  authLimiter,
  validate(registerSeekerSchema),
  AuthController.registerSeeker,
);
router.post("/login", authLimiter, validate(loginSchema), AuthController.login);
router.post("/refresh", validate(refreshSchema), AuthController.refresh);
router.get("/me", authenticate, AuthController.me);

export default router;
