import { Company } from "./models/company.model.js";
import { District } from "./models/district.model.js";
import { Industry } from "./models/industry.model.js";
import { Job } from "./models/job.model.js";
import { JobCategory } from "./models/job-category.model.js";
import { Skill } from "./models/skill.model.js";

let initialised = false;

export function setupAssociations() {
  if (initialised) return;
  initialised = true;

  Company.belongsTo(Industry, { foreignKey: "industry_id", as: "industry" });
  Company.belongsTo(District, { foreignKey: "district_id", as: "district" });
  Company.hasMany(Job, { foreignKey: "company_id", as: "jobs" });

  Job.belongsTo(Company, { foreignKey: "company_id", as: "company" });
  Job.belongsTo(JobCategory, { foreignKey: "category_id", as: "category" });
  Job.belongsTo(District, { foreignKey: "district_id", as: "district" });
  Job.belongsToMany(Skill, {
    through: "job_skills",
    foreignKey: "job_id",
    otherKey: "skill_id",
    as: "skills",
    timestamps: false,
  });

  JobCategory.belongsTo(JobCategory, { foreignKey: "parent_id", as: "parent" });
  JobCategory.hasMany(JobCategory, { foreignKey: "parent_id", as: "children" });
}
