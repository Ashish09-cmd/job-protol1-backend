import { Op, type Order } from "sequelize";
import { ApiError } from "../../middleware/error-handlers/ApiError.js";
import { Company } from "../models/company.model.js";
import { District } from "../models/district.model.js";
import { Job } from "../models/job.model.js";
import { JobCategory } from "../models/job-category.model.js";
import { Skill } from "../models/skill.model.js";
import type { JobListQuery } from "./public.validation.js";

const escapeLike = (s: string) => s.replace(/[\\%_]/g, "\\$&");

const SORTS: Record<JobListQuery["sort"], Order> = {
  newest: [
    ["published_at", "DESC"],
    ["id", "ASC"],
  ],
  salary_high: [
    ["salary_max", "DESC NULLS LAST"],
    ["id", "ASC"],
  ],
  deadline: [
    ["deadline", "ASC NULLS LAST"],
    ["id", "ASC"],
  ],
};

const companyInclude = {
  model: Company,
  as: "company",
  attributes: ["id", "name", "slug", "logo_path", "verification_status"],
  required: true,
  where: { verification_status: "verified" }, // only verified companies appear publicly
};

function toJobListItem(job: Job, skills: Skill[] = []) {
  return {
    id: job.id,
    title: job.title,
    slug: job.slug,
    employment_type: job.employment_type,
    job_level: job.job_level,
    education_level: job.education_level,
    summary: job.summary,
    vacancies: job.vacancies,
    salary_min: job.salary_min,
    salary_max: job.salary_max,
    salary_negotiable: job.salary_negotiable,
    deadline: job.deadline,
    published_at: job.published_at,
    company: job.company && {
      id: job.company.id,
      name: job.company.name,
      slug: job.company.slug,
      logo_path: job.company.logo_path,
    },
    category: job.category && { id: job.category.id, name: job.category.name },
    district: job.district && { id: job.district.id, name: job.district.name },
    skills: skills.map((s) => ({ id: s.id, name: s.name })),
  };
}

export class PublicJobService {
  static async list(query: JobListQuery) {
    const {
      page,
      limit,
      q,
      employment_type,
      job_level,
      education_level,
      category,
      district,
      sort,
    } = query;

    const and: Record<string, unknown>[] = [{ status: "published" }];

    if (employment_type) and.push({ employment_type });
    if (job_level) and.push({ job_level });
    if (education_level) and.push({ education_level });
    if (district) and.push({ district_id: district });

    if (category) {
      // A parent category also matches its sub-categories
      const matches = await JobCategory.findAll({
        where: { [Op.or]: [{ id: category }, { parent_id: category }] },
        attributes: ["id"],
      });
      and.push({ category_id: { [Op.in]: matches.map((c) => c.id) } });
    }

    if (q) {
      const pattern = `%${escapeLike(q)}%`;
      and.push({
        [Op.or]: [
          { title: { [Op.iLike]: pattern } },
          { summary: { [Op.iLike]: pattern } },
          { "$company.name$": { [Op.iLike]: pattern } },
        ],
      });
    }

    const { rows, count } = await Job.findAndCountAll({
      where: { [Op.and]: and },
      include: [
        companyInclude,
        { model: JobCategory, as: "category", attributes: ["id", "name"] },
        { model: District, as: "district", attributes: ["id", "name"] },
      ],
      order: SORTS[sort],
      limit,
      offset: (page - 1) * limit,
    });

    // Second small query for skills: loading them in the main query would break LIMIT
    const withSkills = rows.length
      ? await Job.findAll({
          where: { id: rows.map((r) => r.id) },
          attributes: ["id"],
          include: [
            {
              model: Skill,
              as: "skills",
              attributes: ["id", "name"],
              through: { attributes: [] },
            },
          ],
        })
      : [];
    const skillsByJob = new Map(withSkills.map((j) => [j.id, j.skills ?? []]));

    return {
      data: rows.map((job) => toJobListItem(job, skillsByJob.get(job.id))),
      pagination: {
        page,
        limit,
        total: count,
        totalPages: Math.ceil(count / limit),
      },
    };
  }

  static async getBySlug(slug: string) {
    const job = await Job.findOne({
      where: { slug, status: "published" },
      include: [
        {
          ...companyInclude,
          attributes: [
            "id",
            "name",
            "slug",
            "logo_path",
            "website",
            "description",
          ],
        },
        { model: JobCategory, as: "category", attributes: ["id", "name"] },
        { model: District, as: "district", attributes: ["id", "name"] },
        {
          model: Skill,
          as: "skills",
          attributes: ["id", "name"],
          through: { attributes: [] },
        },
      ],
    });
    if (!job) throw ApiError.notFound("Job not found");

    return {
      ...toJobListItem(job, job.skills),
      description: job.description,
      responsibilities: job.responsibilities,
      requirements: job.requirements,
      company: job.company && {
        id: job.company.id,
        name: job.company.name,
        slug: job.company.slug,
        logo_path: job.company.logo_path,
        website: job.company.website,
        description: job.company.description,
      },
    };
  }
}
