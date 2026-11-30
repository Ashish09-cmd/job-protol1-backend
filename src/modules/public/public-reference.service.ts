import { District } from "../models/district.model.js";
import { Industry } from "../models/industry.model.js";
import { JobCategory } from "../models/job-category.model.js";
import { Skill } from "../models/skill.model.js";

const EMPLOYMENT_TYPES = [
  { value: "full_time", label: "Full-time" },
  { value: "part_time", label: "Part-time" },
  { value: "internship", label: "Internship" },
  { value: "contract", label: "Contract" },
  { value: "freelance", label: "Freelance" },
];

const JOB_LEVELS = [
  { value: "entry", label: "Entry level" },
  { value: "mid", label: "Mid level" },
  { value: "senior", label: "Senior level" },
  { value: "top", label: "Top level" },
];

export class PublicReferenceService {
  static async filters() {
    const [categories, districts, industries, skills] = await Promise.all([
      JobCategory.findAll({
        attributes: ["id", "name", "parent_id"],
        order: [["name", "ASC"]],
        raw: true,
      }),
      District.findAll({
        attributes: ["id", "name"],
        order: [["name", "ASC"]],
        raw: true,
      }),
      Industry.findAll({
        attributes: ["id", "name"],
        order: [["name", "ASC"]],
        raw: true,
      }),
      Skill.findAll({
        attributes: ["id", "name"],
        order: [["name", "ASC"]],
        raw: true,
      }),
    ]);

    // Turn the flat category list into parent -> children
    const categoryTree = categories
      .filter((c) => !c.parent_id)
      .map((parent) => ({
        id: parent.id,
        name: parent.name,
        children: categories
          .filter((c) => c.parent_id === parent.id)
          .map((child) => ({ id: child.id, name: child.name })),
      }));

    return {
      categories: categoryTree,
      districts,
      industries,
      skills,
      employment_types: EMPLOYMENT_TYPES,
      job_levels: JOB_LEVELS,
    };
  }
}
