import type { Request, Response } from "express";
import { parseQuery } from "../../utils/parse.util.js";
import { PublicJobService } from "./public.service.js";
import { jobListQuerySchema } from "./public.validation.js";
import { PublicReferenceService } from "./public-reference.service.js";

export class PublicController {
  static async listJobs(req: Request, res: Response) {
    const query = parseQuery(jobListQuerySchema, req.query);
    const result = await PublicJobService.list(query);
    res.json({ success: true, message: "Jobs fetched", ...result });
  }

  static async getJob(req: Request, res: Response) {
    const job = await PublicJobService.getBySlug(String(req.params.slug));
    res.json({ success: true, message: "Job fetched", data: job });
  }

  static async getFilters(_req: Request, res: Response) {
    const data = await PublicReferenceService.filters();
    res.json({ success: true, message: "Filters fetched", data });
  }
}
