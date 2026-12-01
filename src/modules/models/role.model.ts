import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type NonAttribute,
} from "sequelize";
import { sequelize } from "../../config/db.js";
import type { Permission } from "./permission.model.js";

export class Role extends Model<
  InferAttributes<Role>,
  InferCreationAttributes<Role>
> {
  declare id: CreationOptional<string>;
  declare role_name: string;
  declare description: CreationOptional<string | null>;
  declare is_system: CreationOptional<boolean>;
  declare company_id: CreationOptional<string | null>;

  declare permissions?: NonAttribute<Permission[]>;
}

Role.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    role_name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING },
    is_system: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    company_id: { type: DataTypes.UUID, allowNull: true },
  },
  { sequelize, tableName: "roles", underscored: true },
);
