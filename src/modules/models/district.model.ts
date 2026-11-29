import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { sequelize } from "../../config/db.js";

export class District extends Model<
  InferAttributes<District>,
  InferCreationAttributes<District>
> {
  declare id: CreationOptional<string>;
  declare name: string;
  declare province: CreationOptional<string | null>;
}

District.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    province: { type: DataTypes.STRING },
  },
  { sequelize, tableName: "districts", underscored: true },
);
