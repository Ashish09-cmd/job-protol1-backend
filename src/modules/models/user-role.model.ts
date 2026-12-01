import {
  DataTypes,
  Model,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { sequelize } from "../../config/db.js";

export class UserRole extends Model<
  InferAttributes<UserRole>,
  InferCreationAttributes<UserRole>
> {
  declare user_id: string;
  declare role_id: string;
}

UserRole.init(
  {
    user_id: { type: DataTypes.UUID, primaryKey: true },
    role_id: { type: DataTypes.UUID, primaryKey: true },
  },
  { sequelize, tableName: "user_roles", underscored: true, timestamps: false },
);
