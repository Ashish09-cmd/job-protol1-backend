import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { sequelize } from "../../config/db.js";

export class JobCategory extends Model<
  InferAttributes<JobCategory>,
  InferCreationAttributes<JobCategory>
> {
  declare id: CreationOptional<string>;
  declare name: string;
  declare parent_id: CreationOptional<string | null>;
}

JobCategory.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    parent_id: { type: DataTypes.UUID, allowNull: true },
  },
  { sequelize, tableName: "job_categories", underscored: true },
);
