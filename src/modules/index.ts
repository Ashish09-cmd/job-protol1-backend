import { Router } from "express";
import { sequelize } from "../config/db.js";

const router = Router();

router.get("/health", async (_req, res) => {
  await sequelize.authenticate();
  res.json({
    success: true,
    message: "API and database are healthy",
    data: { time: new Date().toISOString() },
  });
});

// Later: router.use("/auth", authRoutes); router.use("/public", publicRoutes); ...

export default router;
