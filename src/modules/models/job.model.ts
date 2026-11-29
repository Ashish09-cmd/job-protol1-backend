import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type NonAttribute,
} from "sequelize";
import { sequelize } from "../../config/db.js";
import type { Company } from "./company.model.js";
import type { District } from "./district.model.js";
import type { JobCategory } from "./job-category.model.js";
import type { Skill } from "./skill.model.js";

export type EmploymentType =
  | "full_time"
  | "part_time"
  | "internship"
  | "contract"
  | "freelance";
export type JobLevel = "entry" | "mid" | "senior" | "top";
export type JobStatus = "draft" | "published" | "closed";

export class Job extends Model<
  InferAttributes<Job>,
  InferCreationAttributes<Job>
> {
  declare id: CreationOptional<string>;
  declare company_id: string;
  declare category_id: CreationOptional<string | null>;
  declare district_id: CreationOptional<string | null>;
  declare title: string;
  declare slug: string;
  declare employment_type: EmploymentType;
  declare job_level: JobLevel;
  declare education_level: CreationOptional<string | null>;
  declare summary: CreationOptional<string | null>;
  declare description: string;
  declare responsibilities: CreationOptional<string | null>;
  declare requirements: CreationOptional<string | null>;
  declare vacancies: CreationOptional<number>;
  declare salary_min: CreationOptional<number | null>;
  declare salary_max: CreationOptional<number | null>;
  declare salary_negotiable: CreationOptional<boolean>;
  declare deadline: CreationOptional<Date | null>;
  declare status: CreationOptional<JobStatus>;
  declare published_at: CreationOptional<Date | null>;

  // Filled only when loaded with include
  declare company?: NonAttribute<Company>;
  declare category?: NonAttribute<JobCategory>;
  declare district?: NonAttribute<District>;
  declare skills?: NonAttribute<Skill[]>;
}

Job.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    company_id: { type: DataTypes.UUID, allowNull: false },
    category_id: { type: DataTypes.UUID },
    district_id: { type: DataTypes.UUID },
    title: { type: DataTypes.STRING, allowNull: false },
    slug: { type: DataTypes.STRING, allowNull: false, unique: true },
    employment_type: { type: DataTypes.STRING, allowNull: false },
    job_level: { type: DataTypes.STRING, allowNull: false },
    education_level: { type: DataTypes.STRING },
    summary: { type: DataTypes.TEXT },
    description: { type: DataTypes.TEXT, allowNull: false },
    responsibilities: { type: DataTypes.TEXT },
    requirements: { type: DataTypes.TEXT },
    vacancies: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
    salary_min: { type: DataTypes.INTEGER },
    salary_max: { type: DataTypes.INTEGER },
    salary_negotiable: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    deadline: { type: DataTypes.DATE },
    status: { type: DataTypes.STRING, allowNull: false, defaultValue: "draft" },
    published_at: { type: DataTypes.DATE },
  },
  { sequelize, tableName: "jobs", underscored: true },
);
