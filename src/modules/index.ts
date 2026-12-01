import { Router } from "express";
import { sequelize } from "../config/db.js";
import authRoutes from "./auth/auth.routes.js";
import publicRoutes from "./public/public.routes.js";

const router = Router();

router.get("/health", async (_req, res) => {
  await sequelize.authenticate();
  res.json({
    success: true,
    message: "API and database are healthy",
    data: { time: new Date().toISOString() },
  });
});

router.use("/auth", authRoutes);
router.use("/public", publicRoutes);

export default router;
