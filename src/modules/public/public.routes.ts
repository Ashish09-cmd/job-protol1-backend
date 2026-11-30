import { Router } from "express";
import { PublicController } from "./public.controller.js";

const router = Router()

router.get("/jobs", PublicController.listJobs);
router.get("/jobs/:slug", PublicController.getJob);
router.get("/filters", PublicController.getFilters)

export default router;