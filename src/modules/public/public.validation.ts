import { z } from "zod";

export const jobListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  q: z.string().trim().min(1).max(100).optional(),
  employment_type: z
    .enum(["full_time", "part_time", "internship", "contract", "freelance"])
    .optional(),
  job_level: z.enum(["entry", "mid", "senior", "top"]).optional(),
  education_level: z
    .enum([
      "undergraduate-freshers",
      "bachelors-graduate",
      "diploma-certificate",
      "masters-phd",
    ])
    .optional(),
  category: z.string().uuid().optional(),
  district: z.string().uuid().optional(),
  sort: z.enum(["newest", "salary_high", "deadline"]).default("newest"),
});

export type JobListQuery = z.infer<typeof jobListQuerySchema>;
