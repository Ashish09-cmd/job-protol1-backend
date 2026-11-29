import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { sequelize } from "../../config/db.js";

export class Company extends Model<
  InferAttributes<Company>,
  InferCreationAttributes<Company>
> {
  declare id: CreationOptional<string>;
  declare name: string;
  declare slug: string;
  declare description: CreationOptional<string | null>;
  declare website: CreationOptional<string | null>;
  declare logo_path: CreationOptional<string | null>;
  declare address: CreationOptional<string | null>;
  declare industry_id: CreationOptional<string | null>;
  declare district_id: CreationOptional<string | null>;
  declare verification_status: CreationOptional<
    "pending" | "verified" | "rejected"
  >;
}

Company.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    slug: { type: DataTypes.STRING, allowNull: false, unique: true },
    description: { type: DataTypes.TEXT },
    website: { type: DataTypes.STRING },
    logo_path: { type: DataTypes.STRING },
    address: { type: DataTypes.STRING },
    industry_id: { type: DataTypes.UUID },
    district_id: { type: DataTypes.UUID },
    verification_status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "pending",
    },
  },
  { sequelize, tableName: "companies", underscored: true },
);
